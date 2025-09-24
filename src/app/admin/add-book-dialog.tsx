'use client';

import { useState, useEffect, useActionState, ChangeEvent } from 'react';
import { useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PlusCircle, Wand2, Link as LinkIcon, Loader2, Upload } from 'lucide-react';
import { createBookAction, getCategoryFromUrlAction, generateCoverAction } from '@/lib/actions';
import { bookCategories, type BookCategory } from '@/lib/types';
import Image from 'next/image';

const bookFormSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  author: z.string().min(1, 'Author is required'),
  year: z.coerce.number().min(1000).max(new Date().getFullYear()),
  category: z.enum(bookCategories),
  url: z.string().url('Invalid URL'),
  coverImage: z.string().min(1, 'Cover image is required.'),
  imageHint: z.string().optional(),
});

type BookFormValues = z.infer<typeof bookFormSchema>;

const initialState = {
  message: '',
  errors: {},
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Adding Book...</> : 'Add Book'}
    </Button>
  );
}

export default function AddBookDialog() {
  const [open, setOpen] = useState(false);
  const [formState, formAction] = useActionState(createBookAction, initialState);
  const { toast } = useToast();
  
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [coverLoading, setCoverLoading] = useState(false);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);

  const form = useForm<BookFormValues>({
    resolver: zodResolver(bookFormSchema),
    defaultValues: {
      title: '',
      author: '',
      year: new Date().getFullYear(),
      category: 'Lainnya',
      url: '',
      coverImage: '',
      imageHint: 'book cover',
    },
  });

  const handleAutoCategory = async () => {
    const url = form.getValues('url');
    if (!url) {
      toast({ variant: 'destructive', title: 'Error', description: 'Please enter a URL first.' });
      return;
    }
    setCategoryLoading(true);
    const result = await getCategoryFromUrlAction(url);
    if (result.category) {
      form.setValue('category', result.category);
      toast({ title: 'Success', description: `Category set to "${result.category}".` });
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
    setCategoryLoading(false);
  };
  
  const handleGenerateCover = async () => {
    const title = form.getValues('title');
    const author = form.getValues('author');
    if (!title || !author) {
        toast({ variant: 'destructive', title: 'Error', description: 'Please enter a title and author first.' });
        return;
    }
    setCoverLoading(true);
    setCoverPreview(null);
    const result = await generateCoverAction(title, author);
    if (result.coverImageDataUri) {
        setCoverPreview(result.coverImageDataUri);
        form.setValue('coverImage', result.coverImageDataUri);
        toast({ title: 'Success', description: 'Cover image generated!' });
    } else {
        toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
    setCoverLoading(false);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const dataUri = reader.result as string;
        form.setValue('coverImage', dataUri, { shouldValidate: true });
        setCoverPreview(dataUri);
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    if (formState.success) {
      toast({ title: 'Success', description: formState.message });
      setOpen(false);
      form.reset();
      setCoverPreview(null);
    } else if (formState.message && !formState.success) {
      toast({ variant: 'destructive', title: 'Error', description: formState.message });
    }
  }, [formState, toast, form]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add New Book
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] md:max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-headline">Add a New Book</DialogTitle>
          <DialogDescription>Fill in the details below to add a new book to the collection.</DialogDescription>
        </DialogHeader>
        <form action={formAction} className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">
              Title
            </Label>
            <Input id="title" name="title" className="col-span-3" required />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="author" className="text-right">
              Author
            </Label>
            <Input id="author" name="author" className="col-span-3" required />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="year" className="text-right">
              Year
            </Label>
            <Input id="year" name="year" type="number" defaultValue={new Date().getFullYear()} className="col-span-3" required />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="url" className="text-right">
              Book URL
            </Label>
            <div className="col-span-3 flex gap-2">
                <Input id="url" name="url" type="url" placeholder="https://" className="flex-grow" required onChange={(e) => form.setValue('url', e.target.value)} />
                <Button type="button" variant="outline" size="icon" onClick={handleAutoCategory} disabled={categoryLoading}>
                    {categoryLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <LinkIcon className="h-4 w-4" />}
                </Button>
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">
              Category
            </Label>
            <Controller name="category" control={form.control} render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                        {bookCategories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                    </SelectContent>
                </Select>
            )} />
            <input type="hidden" name="category" value={form.watch('category')} />
          </div>

          <div className="grid grid-cols-4 items-start gap-4">
            <div className="flex flex-col items-end text-right gap-2 pt-2">
                <Label htmlFor="coverImage">
                Cover Image
                </Label>
                <Button type="button" variant="outline" size="sm" onClick={handleGenerateCover} disabled={coverLoading}>
                    {coverLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Wand2 className="h-4 w-4 mr-1" /> AI</>}
                </Button>
            </div>
            
            <div className="col-span-3 space-y-2">
                {coverLoading && <div className="aspect-video w-full flex items-center justify-center bg-muted rounded-md"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground"/></div>}
                
                {coverPreview && !coverLoading && (
                    <div className="relative aspect-video w-full">
                        <Image src={coverPreview} alt="Book cover preview" fill className="rounded-md object-contain border" />
                    </div>
                )}
                
                <Input id="coverImageUpload" type="file" accept="image/*" onChange={handleFileChange} className="sr-only" />
                <Button asChild variant="outline">
                    <Label htmlFor="coverImageUpload" className="cursor-pointer">
                        <Upload className="mr-2 h-4 w-4" />
                        Upload a file
                    </Label>
                </Button>

                <p className="text-xs text-muted-foreground">Upload an image or generate one with AI.</p>
                {form.formState.errors.coverImage && <p className="text-xs text-destructive">{form.formState.errors.coverImage.message}</p>}
            </div>
          </div>
          <input type="hidden" name="coverImage" value={form.watch('coverImage')} />
          <input type="hidden" name="imageHint" value={form.watch('imageHint')} />

          <DialogFooter>
            <DialogClose asChild>
                <Button type="button" variant="secondary">Cancel</Button>
            </DialogClose>
            <SubmitButton />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// Dummy Controller for shadcn Select with RHF
import * as React from 'react';
import { useFormContext, Controller as RHFController } from 'react-hook-form';

function Controller({ name, control, render }: any) {
    const { control: contextControl } = useFormContext() || {};
    return <RHFController name={name} control={control || contextControl} render={render} />;
}

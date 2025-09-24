'use client';

import { useState, useEffect, useActionState, ChangeEvent } from 'react';
import { useFormStatus } from 'react-dom';
import { useForm, Controller } from 'react-hook-form';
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
import { Pencil, Wand2, Link as LinkIcon, Loader2, Upload } from 'lucide-react';
import { updateBookAction, getCategoryFromUrlAction, generateCoverAction } from '@/lib/actions';
import { Book, bookCategories, type BookCategory } from '@/lib/types';
import Image from 'next/image';

const bookFormSchema = z.object({
  id: z.string(),
  title: z.string().min(1, 'Judul harus diisi'),
  author: z.string().min(1, 'Penulis harus diisi'),
  year: z.coerce.number().min(1000).max(new Date().getFullYear()),
  category: z.enum(bookCategories),
  url: z.string().url('URL tidak valid'),
  coverImage: z.string().min(1, 'Gambar sampul harus ada.'),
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
      {pending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Menyimpan...</> : 'Simpan Perubahan'}
    </Button>
  );
}

export default function EditBookDialog({ book, onBookUpdated }: { book: Book, onBookUpdated: () => void }) {
  const [open, setOpen] = useState(false);
  const [formState, formAction] = useActionState(updateBookAction, initialState);
  const { toast } = useToast();
  
  const [categoryLoading, setCategoryLoading] = useState(false);
  const [coverLoading, setCoverLoading] = useState(false);
  const [coverPreview, setCoverPreview] = useState<string | null>(book.coverImage);

  const form = useForm<BookFormValues>({
    resolver: zodResolver(bookFormSchema),
    defaultValues: {
        ...book
    },
  });

  const handleAutoCategory = async () => {
    const url = form.getValues('url');
    if (!url) {
      toast({ variant: 'destructive', title: 'Error', description: 'Silakan masukkan URL terlebih dahulu.' });
      return;
    }
    setCategoryLoading(true);
    const result = await getCategoryFromUrlAction(url);
    if (result.category) {
      form.setValue('category', result.category);
      toast({ title: 'Berhasil', description: `Kategori diatur ke "${result.category}".` });
    } else {
      toast({ variant: 'destructive', title: 'Error', description: result.error });
    }
    setCategoryLoading(false);
  };
  
  const handleGenerateCover = async () => {
    const title = form.getValues('title');
    const author = form.getValues('author');
    if (!title || !author) {
        toast({ variant: 'destructive', title: 'Error', description: 'Silakan masukkan judul dan penulis terlebih dahulu.' });
        return;
    }
    setCoverLoading(true);
    setCoverPreview(null);
    const result = await generateCoverAction(title, author);
    if (result.coverImageDataUri) {
        setCoverPreview(result.coverImageDataUri);
        form.setValue('coverImage', result.coverImageDataUri);
        toast({ title: 'Berhasil', description: 'Gambar sampul berhasil dibuat!' });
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
      toast({ title: 'Berhasil', description: formState.message });
      onBookUpdated();
      setOpen(false);
    } else if (formState.message && !formState.success && formState.message !== "Validasi gagal. Silakan periksa inputan Anda.") {
      toast({ variant: 'destructive', title: 'Error', description: formState.message });
    }
  }, [formState, toast, onBookUpdated]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="w-full justify-start p-2">
            <Pencil className="mr-2 h-4 w-4" />
            Edit
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] md:max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-headline">Edit Buku</DialogTitle>
          <DialogDescription>Perbarui detail untuk "{book.title}".</DialogDescription>
        </DialogHeader>
        <form action={formAction} className="grid gap-4 py-4">
          <input type="hidden" {...form.register('id')} />
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="title" className="text-right">
              Judul
            </Label>
            <Input id="title" {...form.register('title')} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="author" className="text-right">
              Penulis
            </Label>
            <Input id="author" {...form.register('author')} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="year" className="text-right">
              Tahun
            </Label>
            <Input id="year" type="number" {...form.register('year')} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="url" className="text-right">
              URL Buku
            </Label>
            <div className="col-span-3 flex gap-2">
                <Input id="url" type="url" {...form.register('url')} placeholder="https://" className="flex-grow" />
                <Button type="button" variant="outline" size="icon" onClick={handleAutoCategory} disabled={categoryLoading}>
                    {categoryLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <LinkIcon className="h-4 w-4" />}
                </Button>
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">
              Kategori
            </Label>
             <Controller
                name="category"
                control={form.control}
                render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                        <SelectTrigger className="col-span-3">
                            <SelectValue placeholder="Pilih kategori" />
                        </SelectTrigger>
                        <SelectContent>
                            {bookCategories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                        </SelectContent>
                    </Select>
                )}
            />
          </div>

          <div className="grid grid-cols-4 items-start gap-4">
            <div className="flex flex-col items-end text-right gap-2 pt-2">
                <Label htmlFor="coverImage">
                Gambar Sampul
                </Label>
                <Button type="button" variant="outline" size="sm" onClick={handleGenerateCover} disabled={coverLoading}>
                    {coverLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Wand2 className="h-4 w-4 mr-1" /> AI</>}
                </Button>
            </div>
            
            <div className="col-span-3 space-y-2">
                {coverLoading && <div className="aspect-video w-full flex items-center justify-center bg-muted rounded-md"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground"/></div>}
                
                {coverPreview && !coverLoading && (
                    <div className="relative aspect-video w-full">
                        <Image src={coverPreview} alt="Pratinjau sampul buku" fill className="rounded-md object-contain border" />
                    </div>
                )}
                
                <Input id="coverImageUpload-edit" type="file" accept="image/*" onChange={handleFileChange} className="sr-only" />
                <Button asChild variant="outline">
                    <Label htmlFor="coverImageUpload-edit" className="cursor-pointer">
                        <Upload className="mr-2 h-4 w-4" />
                        Unggah file
                    </Label>
                </Button>

                <p className="text-xs text-muted-foreground">Unggah gambar atau buat dengan AI.</p>
                {form.formState.errors.coverImage && <p className="text-xs text-destructive">{form.formState.errors.coverImage.message}</p>}
            </div>
          </div>
          <input type="hidden" {...form.register('coverImage')} />
          <input type="hidden" {...form.register('imageHint')} />

          <DialogFooter>
            <DialogClose asChild>
                <Button type="button" variant="secondary">Batal</Button>
            </DialogClose>
            <SubmitButton />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

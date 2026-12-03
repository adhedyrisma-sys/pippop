/* Memasang ilustrasi ke buku. Yang belum ada tetap memakai kotak sementara. */
PIPPOP.illustrations.books.forEach((id) => {
  const book = PIPPOP.books.find((b) => b.id === id);
  if (!book) return;
  book.cover = `assets/books/${id}/sampul.jpg`;
  book.pages.forEach((p, i) => (p.art = `assets/books/${id}/${i + 1}.jpg`));
});

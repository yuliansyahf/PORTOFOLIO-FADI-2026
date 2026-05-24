# Portfolio Setup Guide

## 🎨 Palet Warna
- **Hitam**: `#000000` / `bg-black`
- **Putih**: `#FFFFFF` / `bg-white`, `text-white`
- **Kuning**: `#FACC15` / `bg-yellow-400`, `text-yellow-400`

## 📝 Customization

### 1. Update Informasi Pribadi
Edit di `app/page.tsx`:

```typescript
// Ganti dengan informasi Anda:
// Email
"mailto:your.email@example.com" → "mailto:fadi@example.com"

// Links Social Media
"https://linkedin.com" → "https://linkedin.com/in/yourprofile"
"https://github.com" → "https://github.com/yourprofile"
```

### 2. Tambah Project Baru
Di bagian `projects` array, tambahkan:

```typescript
{
  title: "Nama Project",
  description: "Deskripsi project Anda...",
  tech: ["React", "Next.js", "Tailwind CSS"],
  link: "https://link-to-project.com",
}
```

### 3. Tambah Skill Baru
Di bagian `skills` array:

```typescript
{ 
  category: "Category Name", 
  items: ["Skill 1", "Skill 2", "Skill 3"] 
}
```

### 4. Update Metadata
Di `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: "Fadi Alyuliansyah | Frontend Developer",
  description: "Your description here...",
};
```

## 🎯 Feature Highlights

✅ **Responsive Design** - Mobile, tablet, desktop  
✅ **Dark Theme** - Eye-friendly dark mode  
✅ **Modern UI** - Smooth animations dan gradients  
✅ **Navigation** - Smooth scrolling sections  
✅ **Professional Colors** - Black, white, yellow palette  
✅ **Header Background** - Custom SVG dengan geometric patterns  

## 🚀 Deployment

### Build untuk Production
```bash
npm run build
npm start
```

### Deploy ke Vercel
1. Push code ke GitHub
2. Buka [vercel.com](https://vercel.com)
3. Import repository
4. Deploy!

## 📱 Sections

1. **Hero** - Greeting & CTA buttons
2. **About** - Tentang Anda & background
3. **Projects** - Portfolio showcase
4. **Skills** - Technical skills
5. **Contact** - Links untuk connect
6. **Footer** - Copyright info

## 🎨 Customisasi Lanjutan

### Background Header
SVG background ada di `public/header-bg.svg` - bisa diedit sesuai keinginan!

### Color Customization
Semua warna menggunakan Tailwind classes:
- Yellow: `text-yellow-400`, `bg-yellow-400`
- Edit `tailwind.config.ts` untuk custom colors

### Fonts
Menggunakan Geist font dari Google Fonts (sudah setup di `layout.tsx`)

---

**Tips:** Test responsiveness dengan membuka DevTools (F12) dan gunakan device emulation!

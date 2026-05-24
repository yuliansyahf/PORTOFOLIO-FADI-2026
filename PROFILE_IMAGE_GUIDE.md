# 🖼️ HERO SECTION - PROFILE IMAGE CUSTOMIZATION

## New Hero Layout

Hero section sekarang menggunakan **layout seperti referensi Betty Roselia**:

```
┌─────────────────────────────────────────────────┐
│                                                 │
│  LEFT (Text)              RIGHT (Photo)         │
│  ✨ Welcome Badge         Circular Image        │
│  Big Heading              Grid Pattern          │
│  Description              Decorative Badges     │
│  CTA Buttons              Feedback Card         │
│  Stats                                          │
│                                                 │
└─────────────────────────────────────────────────┘
```

## 🎨 Features

✅ **Text di Kiri** - Aligned to left, full content
✅ **Foto Profil di Kanan** - Circular design dengan border
✅ **Grid Background** - Abstract horizontal lines (subtle)
✅ **Decorative Badges** - Icons around photo (React, Code, GitHub, LinkedIn)
✅ **Feedback Card** - Client testimonial below image
✅ **Stats Display** - Years experience & projects completed
✅ **Smooth Animations** - All elements animate on load

## 🖼️ Ganti Foto Profil

### Cara 1: Gunakan URL dari Internet (EASIEST)

```typescript
// File: app/page.tsx
// Cari line ~350

src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
    //                                       ^^^ ganti ID ini

// Atau gunakan foto Anda sendiri dari:
// - Unsplash: https://unsplash.com
// - Pexels: https://pexels.com
// - Pixabay: https://pixabay.com

// Format URL yang disarankan:
// https://images.unsplash.com/photo-[ID]?w=400&h=400&fit=crop
```

### Cara 2: Upload Foto Anda ke Folder

```bash
1. Buat folder: public/profile/
2. Copy foto Anda: my-photo.jpg
3. Update di app/page.tsx:

   src="/profile/my-photo.jpg"
```

### Cara 3: Gunakan Foto Placeholder Temporary

Tersedia beberapa pilihan placeholder:

```typescript
// Random professional portrait
"https://api.dicebear.com/7.x/avataaars/svg?seed=Fadi"

// Gradient avatar
"https://avatars.dicebear.com/api/initials/FA.svg"

// Placeholder image
"https://via.placeholder.com/400x400?text=Profile"
```

## 📸 Rekomendasi Foto Profil

### Karakteristik Ideal:
- ✅ Square ratio (1:1)
- ✅ Minimal 400x400px
- ✅ Close-up headshot or portrait
- ✅ Good lighting
- ✅ Professional appearance
- ✅ Neutral background
- ✅ PNG atau JPG

### Tempat Download:
- **Professional**: LinkedIn profile photo
- **Free stock**: Unsplash, Pexels, Pixabay
- **AI Generated**: Remove.bg (background remover)
- **Placeholder**: Dicebear, Placeholder.com

## 🎯 Edit Foto Online (Free)

Jika ingin edit foto sebelum upload:

1. **Crop ke Square**: https://www.canva.com
2. **Remove Background**: https://remove.bg
3. **Adjust Color**: https://pixlr.com
4. **Make Avatar**: https://www.dicebear.com

## 📐 Image Dimensions

```typescript
// Current setup di code:
width: 400px height: 400px
fit: crop

// Recommended:
- Display: 400x400px
- Upload: 800x800px (for retina display)
- Max: 1000x1000px
```

## 🎭 Decorative Badges Around Photo

Saat ini ada 4 icons di sekitar foto:

```
        React (top)
           |
LinkedIn - PHOTO - Code
           |
        GitHub (bottom-right)
```

### Ganti Icons:

```typescript
// File: app/page.tsx
// Cari decorative badges section (~line 300-330)

// Ubah icon apa saja:
<DecorativeBadge icon={FaReact} label="React" delay={0.3} />
                     ^^^^^^^^
// Ganti FaReact dengan icon lain:
// FaNode, FaCode, FaGithub, FaLinkedin, FaEnvelope, dst

// Atau import icon baru:
import { SiNextdotjs } from "react-icons/si";
// <DecorativeBadge icon={SiNextdotjs} label="Next.js" delay={0.3} />
```

## 💬 Client Feedback Card

Teks feedback di bawah gambar:

```typescript
// File: app/page.tsx
// Cari "Client Feedback" (~line 340)

"Amazing work and professional approach!"
// ^^ Ganti dengan feedback Anda
```

## 🔄 Circular Image Border

### Customize Border:

```typescript
// Current:
className="absolute inset-0 rounded-full border-3 border-yellow-400/50 shadow-2xl shadow-yellow-400/20"
                                        ^^^^^^ border thickness
                                               ^^^^^^^^^^^ border color
                                                           ^^^^^^ shadow

// Ubah warna border:
border-yellow-400/50   → border-blue-400/50
shadow-yellow-400/20   → shadow-blue-400/20

// Ubah ketebalan:
border-3  → border-2 (lebih tipis) atau border-4 (lebih tebal)
```

## 🎨 Grid Background

Grid pattern ada di background:

```typescript
// File: app/page.tsx
// GridBackground component (~line 25-45)

// Ubah opacity:
opacity-5  → opacity-10 (lebih jelas) atau opacity-3 (lebih subtle)

// Ubah warna grid:
stroke="#FACC15"  → stroke="#FF0000" (red) dst
```

## 📊 Stats Numbers

Update statistik:

```typescript
// File: app/page.tsx
// Cari stats section (~line 270)

{ number: "10+", label: "YEARS EXPERIENCE" }
            ^^^^ ubah ini
{ number: "577", label: "PROJECTS COMPLETED" }
            ^^^ ubah ini
```

## ✅ Checklist

```
☐ Pilih foto yang tepat
☐ Compress ke max 400x400px
☐ Update URL atau upload ke public/
☐ Ganti decorative icons (opsional)
☐ Update client feedback text
☐ Update stats numbers
☐ Test di browser
☐ Check mobile view
☐ Deploy!
```

## 🚀 Quick Update Steps

1. **Pilih foto profil** dari komputer atau online
2. **Copy URL** atau **upload ke public/**
3. **Update di app/page.tsx baris ~350:**
   ```typescript
   src="https://your-photo-url-here"
   ```
4. **Refresh browser** → Foto akan berubah!
5. **Customize decorative icons** (opsional)
6. **Update feedback text** (opsional)

## 💡 Pro Tips

1. **Foto terlalu besar?** Gunakan site untuk compress:
   - https://tinypng.com
   - https://imageresizer.com

2. **Ingin background dihilangkan?** Gunakan:
   - https://remove.bg
   - https://www.photoshop.com

3. **Ingin membuat avatar custom?** Coba:
   - https://www.avataaars.com
   - https://www.dicebear.com

4. **Ingin mengubah ukuran?** Gunakan:
   - https://pixlr.com
   - https://www.canva.com

---

**Semuanya siap! Tinggal ganti foto Anda dan selesai!** 🎉

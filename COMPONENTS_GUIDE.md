# Portfolio Components

Untuk organisasi kode yang lebih baik, Anda bisa split halaman utama menjadi components terpisah.

## Struktur Folder yang Disarankan

```
app/
├── layout.tsx
├── page.tsx
└── components/
    ├── Navigation.tsx
    ├── HeroSection.tsx
    ├── AboutSection.tsx
    ├── ProjectsSection.tsx
    ├── SkillsSection.tsx
    ├── ContactSection.tsx
    └── Footer.tsx
```

## Contoh Component: Navigation.tsx

```typescript
'use client';

interface NavProps {
  activeNav: string;
  setActiveNav: (nav: string) => void;
}

export function Navigation({ activeNav, setActiveNav }: NavProps) {
  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-yellow-500/30">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-yellow-400">FA</h2>
        <div className="hidden md:flex gap-8">
          {["Home", "About", "Projects", "Skills", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setActiveNav(item.toLowerCase())}
              className={`transition-colors ${
                activeNav === item.toLowerCase()
                  ? "text-yellow-400"
                  : "text-gray-300 hover:text-yellow-300"
              }`}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
```

## Tips untuk Development

1. **Live Preview** - Buka `http://localhost:3000` di browser
2. **Hot Reload** - Perubahan file akan auto-reload
3. **Mobile Testing** - Buka DevTools > Toggle Device Toolbar (Ctrl+Shift+M)
4. **Performance** - Check Lighthouse scores di DevTools

## Color Palette Reference

| Warna | Hex | Tailwind | Usage |
|-------|-----|----------|-------|
| Hitam | #000000 | black | Background utama |
| Putih | #FFFFFF | white | Text utama |
| Kuning | #FACC15 | yellow-400 | Accents & highlights |
| Gray | #1F2937 | gray-800 | Secondary bg |

Selamat membangun! 🚀

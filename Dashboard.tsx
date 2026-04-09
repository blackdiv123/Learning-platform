@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
  
  --color-brand-turquoise: #40E0D0;
  --color-brand-aqua: #00FFFF;
  --color-brand-dark: #1a1a1a;
}

@layer base {
  body {
    @apply font-sans text-gray-900 bg-white;
  }
}

@layer utilities {
  .bg-brand-gradient {
    background: linear-gradient(135deg, #40E0D0 0%, #00FFFF 100%);
  }
  
  .text-brand-gradient {
    background: linear-gradient(135deg, #40E0D0 0%, #00FFFF 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  
  .border-brand-gradient {
    border-image: linear-gradient(135deg, #40E0D0 0%, #00FFFF 100%) 1;
  }

  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
}

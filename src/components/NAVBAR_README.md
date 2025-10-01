# Guía de la Navbar con Efecto Glass

## 🎨 Cómo funciona el efecto Glass

El efecto Glass (vidrio) necesita tener **contenido detrás** para mostrar el desenfoque y transparencia. Por eso:

1. La navbar está en posición `fixed` (fija en la parte superior)
2. El contenido de la página se desplaza debajo de ella
3. Cuando haces scroll, puedes ver el efecto glass sobre el contenido

## 📝 Personalización de la Navbar

### Cambiar los enlaces del menú

```tsx
<Navbar
  logo="Tu Logo"
  items={[
    { label: "Inicio", href: "#inicio" },
    { label: "Proyectos", href: "#proyectos" },
    { label: "Contacto", href: "#contacto" },
  ]}
/>
```

### Ajustar el efecto Glass

Edita el componente `Navbar.tsx` y modifica estos parámetros en `<GlassSurface>`:

- `blur={12}` - Intensidad del desenfoque (1-20)
- `opacity={0.7}` - Opacidad del glass (0-1)
- `backgroundOpacity={0.3}` - Opacidad del fondo (0-1)
- `saturation={1.5}` - Saturación de color (0-3)
- `brightness={95}` - Brillo (0-200)
- `borderRadius={16}` - Radio de los bordes

### Ejemplo de navbar más transparente:

```tsx
<GlassSurface
  width="100%"
  height={70}
  borderRadius={16}
  blur={16}           // Más desenfoque
  opacity={0.5}       // Más transparente
  backgroundOpacity={0.2}  // Fondo más transparente
  saturation={2}      // Más saturación
  brightness={100}
>
```

### Ejemplo de navbar más sólida:

```tsx
<GlassSurface
  width="100%"
  height={70}
  borderRadius={16}
  blur={8}            // Menos desenfoque
  opacity={0.9}       // Más opaca
  backgroundOpacity={0.5}  // Fondo más opaco
  saturation={1}
  brightness={90}
>
```

## 🌈 El fondo con gradiente

Para que el efecto glass sea visible, el `layout.tsx` tiene un fondo con gradiente:

- Modo claro: degradado de púrpura, azul y rosa pastel
- Modo oscuro: degradado de gris, púrpura y azul oscuro

Puedes cambiar estos colores editando el className del `<body>` en `src/app/layout.tsx`.

## 💡 Consejos

1. El efecto se ve mejor cuando hay contenido colorido debajo
2. Si el efecto no se ve, asegúrate de hacer scroll en la página
3. Prueba diferentes valores de blur y opacity para el look que prefieras
4. El efecto funciona en Chrome, Edge y navegadores modernos

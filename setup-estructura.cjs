const fs = require("fs");

const components = [
  "HomeHeaderHero",
  "HomeUbicacion",
  "HomeConcursoCeviches",
  "RestaurantesHeaderHero",
  "RestaurantesLista",
  "Edicion1HeaderHero",
  "Edicion1Imagenes",
  "Edicion1ZonaBebidas",
  "Edicion1ActividadesInteractivas",
  "PatrocinadorHeaderHero",
  "PatrocinadorBeneficios",
  "PatrocinadorFormulario",
  "ContactoHeader",
  "ContactoFormulario",
  "Footer"
];

// Crear componentes
components.forEach(name => {
  fs.writeFileSync(
    `src/${name}.astro`,
`---
---

<section class="${name}">
  <!-- pega aquí tu HTML -->
</section>
`
  );
});

// Crear layout
fs.writeFileSync(
  "src/layouts/BaseLayout.astro",
`---
import Footer from "../Footer.astro";
---

<html lang="es">
  <body>
    <main>
      <slot />
    </main>
    <Footer />
  </body>
</html>
`
);

console.log("🚀 Estructura creada");
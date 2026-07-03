# Dependency Graph

```mermaid
graph TD;
    Root(Monorepo Root) --> WebApp(Next.js Web App);
    
    %% Web App Dependencies
    WebApp --> React(React 19 & DOM);
    WebApp --> NextJS(Next.js 15.1);
    WebApp --> Styling(Tailwind CSS & PostCSS);
    WebApp --> UI_Libs(Lucide, Sonner, Framer Motion);
    WebApp --> ThreeJS(Three.js, React-Three-Fiber, Three-Globe);

    %% Internal Modules
    NextJS --> AppRouter(src/app/*);
    AppRouter --> Layouts(src/layouts/*);
    AppRouter --> Providers(Theme & Language Contexts);
    Layouts --> Pages(src/pages_old mapped);
    Pages --> Components(src/components/*);
    
    Components --> UIDomain(src/components/ui);
    Components --> FeatureDomain(src/components/admin/student/company);
```

## Key Dependencies
1. **Next.js & React:** Core frameworks for application rendering and logic.
2. **Tailwind CSS:** Foundation for all aesthetic styling.
3. **Framer Motion (`motion/react`)**: Powers micro-animations and page transitions to ensure a modern, premium feel.
4. **Three.js Ecosystem (`three`, `@react-three/fiber`, `three-globe`)**: Renders interactive 3D elements like the globe on the login page.
5. **Lucide React:** Iconography library.
6. **Sonner:** Toast notification system for providing user feedback.

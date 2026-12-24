// Imports.
import { defineShortcutsSetup } from "@slidev/types";


// Add custom shortcuts.
export default defineShortcutsSetup((nav, base) => [
    ...base,
    { key: 'w', fn: () => nav.toggleDrawing() },
]);

/** The component type a drawn name belongs to: the part before a comma ("Page header, Analytics" → "Page header").
 *  Shared by the name index on category pages (client) and on component pages (server). */
export const baseName = (name: string) => name.split(",")[0].trim();

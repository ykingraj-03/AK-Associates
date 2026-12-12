import type { StructureResolver } from "sanity/structure";

export const singletonTypes = new Set(["siteSettings"]);

// Left-hand menu: firm details first (one document), then the lists.
export const structure: StructureResolver = (S) =>
  S.list()
    .title("Website content")
    .items([
      S.listItem()
        .title("Firm details")
        .id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings").title("Firm details")),
      S.divider(),
      S.documentTypeListItem("project").title("Projects"),
      S.documentTypeListItem("service").title("Services"),
      S.documentTypeListItem("teamMember").title("Team"),
    ]);

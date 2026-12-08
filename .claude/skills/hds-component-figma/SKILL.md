---
name: "hds-component-figma"
description: "Build or update the Figma component for a handy-ds component from its reviewed internal spec."
version: 2
created: "2026-09-22"
updated: "2026-12-06"
---
## When to Use
Use when the user asks to build or update the Figma component, or when the internal spec is reviewed and Figma is the next step. Can run in parallel with `hds-component-code`.

## Procedure
1. Read the reviewed internal spec at `docs/component-specs/<component>/spec.md`.
2. Load the Figma skills `figma-use` and `figma-generate-library`. For slots, read the section "Slots: createSlot and SLOT Properties" in the `figma-use` reference `references/component-patterns.md`.
3. Make a property map before you build. List each prop and each content area in the spec. Give each one a Figma property type from the section "Property types" below.
4. Open the project's Figma library and create or update the `<component>` page/section.
5. Build every visual state named in the spec (variants, tones, sizes, disabled, etc.) using the semantic tokens from the token mapping.
6. Add the non-variant properties from the property map. Link each property to its layer (`componentPropertyReferences`, or `createSlot()` for a slot).
7. Name layers and states clearly so they map 1:1 to the spec.
8. Set `figma: built` in the internal spec status block and stop. Do not change the other lines.

## Property types
The component is a frame for client content. It holds no built-in data. Most content areas are empty slots.

Use this order. Use the first type that fits.

1. **`VARIANT`**: a visual axis in the spec, such as `variant`, `tone`, `size`, `orientation`, or a state (hover, focus, disabled, invalid, checked). Variants change the look of the component, never its content.
2. **`SLOT`**: an area where the client puts content. This is the default for content. Examples: `children`, a body, a header, a footer, an actions row, the `start` and `end` areas of an input, the items of a list or a carousel.
   - Leave the slot empty in the main component. Do not put sample text, sample images, or sample instances in it.
   - Write the slot `description` from the spec: what content goes in the slot.
   - When the spec limits the content, set `slotSettings`: `preferredValues` for the allowed components, `minChildren` and `maxChildren` for the count. Example: Dialog actions take Buttons only.
   - Give the slot auto-layout (not `GRID`) with the spacing tokens from the spec. The slot hugs its content. Do not give the slot a fixed height.
   - In a component set, do not call `createSlot()` on each variant: each call makes a separate `SLOT` property. Add one property on the set with `set.addComponentProperty('<Name>', 'SLOT')`. Then, in each variant, bind a direct-child frame with `frame.componentPropertyReferences = { slotContentId: key }`.
3. **`TEXT`**: a short string that the component itself lays out and styles. In code, the prop takes a string, not a node. Examples: a Button label, a Field label, a description line. Make the default value the prop name, such as `Label`. Do not write realistic sample copy.
4. **`BOOLEAN`**: an optional part with a fixed shape that the component draws itself. Examples: a required marker, a clear button, a close button. Also use a `BOOLEAN` to hide an empty slot when the empty slot still adds a gap to the layout.
5. **`INSTANCE_SWAP`**: rare. Use it only when all of these conditions are true:
   - The code prop picks one item from a closed set, such as an icon name.
   - The component sets the size and color of that item.
   - A slot with `preferredValues` is not sufficient.

   Most icon props fall here. Most other areas are slots.

Do not make a property for a prop that has no visual effect, such as `name`, `value`, `onChange`, or an `aria-*` prop.

## Pitfalls
- Do not start unless the status block has `spec: reviewed`.
- Do not silently skip Figma — even a placeholder section must exist and match the spec.
- Do not invent visual states or tokens not in the spec.
- Do not build a content area as fixed layers. A content area is a slot.
- Do not put sample data in a component. Sample data goes in examples on the page, outside the component set.
- Do not make a variant for content. Content changes go in slots, text properties, or booleans.
- Do not add a property without a link to a layer. An unlinked property does nothing.

## Verification
1. The Figma file/section for `<component>` exists.
2. Every visual state in the spec has a matching named Figma state.
3. Only `hds/sem/...` token values (or their design-system equivalents) are used in Figma.
4. Every item in the property map has a Figma property, and every property links to a layer.
5. Every slot in the main component is empty. No layer in the main component holds sample data.
6. Each `INSTANCE_SWAP` property meets all the conditions in "Property types".
7. The internal spec status block has `figma: built` before this skill stops.

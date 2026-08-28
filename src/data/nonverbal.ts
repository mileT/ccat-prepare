import type { FigureSpec, Fill, FoldStep, Mark, Question, ShapeName } from "../types";

function mark(shape: ShapeName, fill: Fill = "black", extra: Partial<Mark> = {}): Mark {
  return { shape, fill, ...extra };
}

function fig(...marks: Mark[]): FigureSpec {
  return { marks };
}

function split(kind: FigureSpec["split"], a: Fill, b: Fill): FigureSpec {
  return { split: kind, splitFills: [a, b] };
}

function paper(holes: { x: number; y: number }[]): FigureSpec {
  return { holes };
}

function choiceFig(spec: FigureSpec) {
  return { visual: { kind: "figure" as const, spec } };
}

function choicePaper(holes: { x: number; y: number }[]) {
  return choiceFig(paper(holes));
}

function fold(steps: FoldStep[]): Question["visual"] {
  return { kind: "fold", steps };
}

export const nonverbalQuestions: Question[] = [
  {
    id: "fc-1",
    battery: "nonverbal",
    subtest: "figure-classification",
    prompt: "The first three figures are alike in some way. Choose the figure that belongs with them.",
    visual: {
      kind: "row",
      figures: [fig(mark("circle", "black")), fig(mark("square", "black")), fig(mark("triangle", "black"))],
    },
    choices: [
      choiceFig(fig(mark("circle", "white"))),
      choiceFig(fig(mark("star", "gray"))),
      choiceFig(fig(mark("diamond", "black"))),
      choiceFig(fig(mark("hexagon", "none"))),
      choiceFig(fig(mark("oval", "hatch"))),
    ],
    answer: 2,
    explain: "All three figures are solid black shapes. The black diamond is the only choice that is also solid black.",
  },
  {
    id: "fc-2",
    battery: "nonverbal",
    subtest: "figure-classification",
    prompt: "The first three figures are alike in some way. Choose the figure that belongs with them.",
    visual: {
      kind: "row",
      figures: [
        fig(mark("triangle", "black")),
        fig(mark("triangle", "none")),
        fig(mark("triangle", "gray", { size: 0.5 })),
      ],
    },
    choices: [
      choiceFig(fig(mark("square", "black"))),
      choiceFig(fig(mark("circle", "none"))),
      choiceFig(fig(mark("pentagon", "gray"))),
      choiceFig(fig(mark("triangle", "hatch"))),
      choiceFig(fig(mark("diamond", "black"))),
    ],
    answer: 3,
    explain: "All three figures are triangles. Fill and size change, so the rule is the shape: another triangle.",
  },
  {
    id: "fc-3",
    battery: "nonverbal",
    subtest: "figure-classification",
    prompt: "The first three figures are alike in some way. Choose the figure that belongs with them.",
    visual: {
      kind: "row",
      figures: [
        fig(mark("square", "none"), mark("circle", "black", { size: 0.28 })),
        fig(mark("triangle", "none"), mark("circle", "black", { size: 0.28 })),
        fig(mark("diamond", "none"), mark("circle", "black", { size: 0.28 })),
      ],
    },
    choices: [
      choiceFig(fig(mark("hexagon", "none"))),
      choiceFig(fig(mark("circle", "none"), mark("square", "black", { size: 0.28 }))),
      choiceFig(fig(mark("pentagon", "none"), mark("circle", "black", { size: 0.28 }))),
      choiceFig(fig(mark("star", "black"))),
      choiceFig(fig(mark("square", "black"))),
    ],
    answer: 2,
    explain: "Each figure is an outline with a small black circle inside. The pentagon with a black circle follows that rule.",
  },
  {
    id: "fc-4",
    battery: "nonverbal",
    subtest: "figure-classification",
    prompt: "The first three figures are alike in some way. Choose the figure that belongs with them.",
    visual: {
      kind: "row",
      figures: [split("v", "black", "white"), split("v", "black", "gray"), split("v", "black", "hatch")],
    },
    choices: [
      choiceFig(split("h", "black", "white")),
      choiceFig(split("v", "white", "black")),
      choiceFig(split("d1", "black", "white")),
      choiceFig(split("v", "black", "none")),
      choiceFig(fig(mark("square", "black"))),
    ],
    answer: 3,
    explain: "Each figure is divided in half vertically, with the left side black. The last option keeps that same split.",
  },
  {
    id: "fc-5",
    battery: "nonverbal",
    subtest: "figure-classification",
    prompt: "The first three figures are alike in some way. Choose the figure that belongs with them.",
    visual: {
      kind: "row",
      figures: [
        fig(mark("arrow", "black", { rotate: 180 })),
        fig(mark("arrow", "gray", { rotate: 180 })),
        fig(mark("arrow", "none", { rotate: 180 })),
      ],
    },
    choices: [
      choiceFig(fig(mark("arrow", "black", { rotate: 0 }))),
      choiceFig(fig(mark("arrow", "black", { rotate: 90 }))),
      choiceFig(fig(mark("triangle", "black"))),
      choiceFig(fig(mark("arrow", "hatch", { rotate: 180 }))),
      choiceFig(fig(mark("plus", "black"))),
    ],
    answer: 3,
    explain: "All three arrows point the same way (up). Fill changes, so the matching choice is another upward arrow.",
  },
  {
    id: "fc-6",
    battery: "nonverbal",
    subtest: "figure-classification",
    prompt: "The first three figures are alike in some way. Choose the figure that belongs with them.",
    visual: {
      kind: "row",
      figures: [fig(mark("square", "none")), fig(mark("rect", "none")), fig(mark("diamond", "none"))],
    },
    choices: [
      choiceFig(fig(mark("triangle", "none"))),
      choiceFig(fig(mark("circle", "none"))),
      choiceFig(fig(mark("pentagon", "none"))),
      choiceFig(fig(mark("hexagon", "black"))),
      choiceFig(fig(mark("square", "none", { rotate: 0, size: 0.55 }))),
    ],
    answer: 4,
    explain: "Square, rectangle, and diamond all have four sides. Another four-sided outline belongs with them.",
  },
  {
    id: "fc-7",
    battery: "nonverbal",
    subtest: "figure-classification",
    prompt: "The first three figures are alike in some way. Choose the figure that belongs with them.",
    visual: {
      kind: "row",
      figures: [
        fig(mark("circle", "none"), mark("circle", "black", { size: 0.16 })),
        fig(mark("square", "gray"), mark("circle", "black", { size: 0.16 })),
        fig(mark("hexagon", "hatch"), mark("circle", "black", { size: 0.16 })),
      ],
    },
    choices: [
      choiceFig(fig(mark("triangle", "none"))),
      choiceFig(fig(mark("star", "none"), mark("circle", "black", { size: 0.16 }))),
      choiceFig(fig(mark("diamond", "black"))),
      choiceFig(fig(mark("circle", "black"))),
      choiceFig(fig(mark("plus", "none"))),
    ],
    answer: 1,
    explain: "Every figure has a small black dot in the centre. The star with a centre dot follows that rule.",
  },
  {
    id: "fc-8",
    battery: "nonverbal",
    subtest: "figure-classification",
    prompt: "The first three figures are alike in some way. Choose the figure that belongs with them.",
    visual: {
      kind: "row",
      figures: [fig(mark("circle", "none")), fig(mark("triangle", "none")), fig(mark("hexagon", "none"))],
    },
    choices: [
      choiceFig(fig(mark("square", "black"))),
      choiceFig(fig(mark("star", "gray"))),
      choiceFig(fig(mark("diamond", "hatch"))),
      choiceFig(fig(mark("pentagon", "none"))),
      choiceFig(fig(mark("oval", "black"))),
    ],
    answer: 3,
    explain: "All three figures are outlines with no fill. The outlined pentagon is the only empty outline in the choices.",
  },
  {
    id: "fm-1",
    battery: "nonverbal",
    subtest: "figure-matrices",
    prompt: "The figures in the grid change in a certain way. Choose the figure that belongs in the empty box.",
    visual: {
      kind: "matrix",
      cells: [
        [fig(mark("circle", "none")), fig(mark("circle", "black"))],
        [fig(mark("square", "none")), null],
      ],
    },
    choices: [
      choiceFig(fig(mark("square", "none"))),
      choiceFig(fig(mark("circle", "black"))),
      choiceFig(fig(mark("square", "black"))),
      choiceFig(fig(mark("triangle", "black"))),
      choiceFig(fig(mark("square", "gray"))),
    ],
    answer: 2,
    explain: "Across each row the shape stays the same and the fill changes from empty to black. The missing cell is a black square.",
  },
  {
    id: "fm-2",
    battery: "nonverbal",
    subtest: "figure-matrices",
    prompt: "The figures in the grid change in a certain way. Choose the figure that belongs in the empty box.",
    visual: {
      kind: "matrix",
      cells: [
        [fig(mark("circle", "black", { size: 0.35 })), fig(mark("circle", "black", { size: 0.72 }))],
        [fig(mark("square", "black", { size: 0.35 })), null],
      ],
    },
    choices: [
      choiceFig(fig(mark("circle", "black", { size: 0.72 }))),
      choiceFig(fig(mark("square", "black", { size: 0.35 }))),
      choiceFig(fig(mark("square", "none", { size: 0.72 }))),
      choiceFig(fig(mark("square", "black", { size: 0.72 }))),
      choiceFig(fig(mark("triangle", "black", { size: 0.72 }))),
    ],
    answer: 3,
    explain: "Across each row the shape stays the same and grows larger. The missing cell is a large black square.",
  },
  {
    id: "fm-3",
    battery: "nonverbal",
    subtest: "figure-matrices",
    prompt: "The figures in the grid change in a certain way. Choose the figure that belongs in the empty box.",
    visual: {
      kind: "matrix",
      cells: [
        [fig(mark("circle", "none")), fig(mark("circle", "none"), mark("circle", "black", { size: 0.2 }))],
        [fig(mark("square", "none")), null],
      ],
    },
    choices: [
      choiceFig(fig(mark("square", "black"))),
      choiceFig(fig(mark("circle", "none"), mark("circle", "black", { size: 0.2 }))),
      choiceFig(fig(mark("square", "none"), mark("circle", "black", { size: 0.2 }))),
      choiceFig(fig(mark("triangle", "none"))),
      choiceFig(fig(mark("square", "none"))),
    ],
    answer: 2,
    explain: "The second figure in each row is the first figure with a centre dot added. The missing cell is a square with a dot.",
  },
  {
    id: "fm-4",
    battery: "nonverbal",
    subtest: "figure-matrices",
    prompt: "The figures in the grid change in a certain way. Choose the figure that belongs in the empty box.",
    visual: {
      kind: "matrix",
      cells: [
        [fig(mark("arrow", "black", { rotate: 180 })), fig(mark("arrow", "black", { rotate: 270 }))],
        [fig(mark("arrow", "black", { rotate: 90 })), null],
      ],
    },
    choices: [
      choiceFig(fig(mark("arrow", "black", { rotate: 180 }))),
      choiceFig(fig(mark("arrow", "black", { rotate: 0 }))),
      choiceFig(fig(mark("arrow", "black", { rotate: 90 }))),
      choiceFig(fig(mark("triangle", "black"))),
      choiceFig(fig(mark("arrow", "gray", { rotate: 270 }))),
    ],
    answer: 1,
    explain: "Each row rotates the arrow 90° clockwise. An upward arrow rotated 90° clockwise points right.",
  },
  {
    id: "fm-5",
    battery: "nonverbal",
    subtest: "figure-matrices",
    prompt: "The figures in the grid change in a certain way. Choose the figure that belongs in the empty box.",
    visual: {
      kind: "matrix",
      cells: [
        [fig(mark("circle", "none")), fig(mark("circle", "gray")), fig(mark("circle", "black"))],
        [fig(mark("square", "none")), fig(mark("square", "gray")), fig(mark("square", "black"))],
        [fig(mark("triangle", "none")), fig(mark("triangle", "gray")), null],
      ],
    },
    choices: [
      choiceFig(fig(mark("triangle", "none"))),
      choiceFig(fig(mark("triangle", "gray"))),
      choiceFig(fig(mark("circle", "black"))),
      choiceFig(fig(mark("triangle", "black"))),
      choiceFig(fig(mark("square", "black"))),
    ],
    answer: 3,
    explain: "Each row keeps the same shape while the fill goes white → gray → black. The missing cell is a black triangle.",
  },
  {
    id: "fm-6",
    battery: "nonverbal",
    subtest: "figure-matrices",
    prompt: "The figures in the grid change in a certain way. Choose the figure that belongs in the empty box.",
    visual: {
      kind: "matrix",
      cells: [
        [fig(mark("circle", "none")), fig(mark("square", "none")), fig(mark("triangle", "none"))],
        [fig(mark("circle", "gray")), fig(mark("square", "gray")), fig(mark("triangle", "gray"))],
        [fig(mark("circle", "black")), fig(mark("square", "black")), null],
      ],
    },
    choices: [
      choiceFig(fig(mark("triangle", "gray"))),
      choiceFig(fig(mark("circle", "black"))),
      choiceFig(fig(mark("square", "black"))),
      choiceFig(fig(mark("triangle", "black"))),
      choiceFig(fig(mark("triangle", "none"))),
    ],
    answer: 3,
    explain: "Columns keep the same shape (circle, square, triangle) and rows get darker. The missing cell is a black triangle.",
  },
  {
    id: "fm-7",
    battery: "nonverbal",
    subtest: "figure-matrices",
    prompt: "The figures in the grid change in a certain way. Choose the figure that belongs in the empty box.",
    visual: {
      kind: "matrix",
      cells: [
        [fig(mark("triangle", "black")), fig(mark("square", "black"))],
        [fig(mark("pentagon", "black")), null],
      ],
    },
    choices: [
      choiceFig(fig(mark("circle", "black"))),
      choiceFig(fig(mark("star", "black"))),
      choiceFig(fig(mark("hexagon", "black"))),
      choiceFig(fig(mark("diamond", "none"))),
      choiceFig(fig(mark("triangle", "black"))),
    ],
    answer: 2,
    explain: "The number of sides increases by 1 in each row: 3 then 4; 5 then 6. The missing cell is a hexagon.",
  },
  {
    id: "fm-8",
    battery: "nonverbal",
    subtest: "figure-matrices",
    prompt: "The figures in the grid change in a certain way. Choose the figure that belongs in the empty box.",
    visual: {
      kind: "matrix",
      cells: [
        [fig(mark("triangle", "black", { rotate: 90 })), fig(mark("triangle", "black", { rotate: -90 }))],
        [fig(mark("arrow", "black", { rotate: 270 })), null],
      ],
    },
    choices: [
      choiceFig(fig(mark("arrow", "black", { rotate: 270 }))),
      choiceFig(fig(mark("arrow", "black", { rotate: 90 }))),
      choiceFig(fig(mark("arrow", "black", { rotate: 0 }))),
      choiceFig(fig(mark("triangle", "black", { rotate: -90 }))),
      choiceFig(fig(mark("arrow", "black", { rotate: 180 }))),
    ],
    answer: 1,
    explain: "The second figure in each row is a left-right mirror of the first. A right-pointing arrow mirrors to a left-pointing arrow.",
  },
  {
    id: "pf-1",
    battery: "nonverbal",
    subtest: "paper-folding",
    prompt: "The square is folded and a hole is punched. Choose how the paper looks when it is unfolded.",
    visual: fold([
      { x: 0.08, y: 0.08, w: 0.84, h: 0.84, foldLine: "h", foldArrow: "up" },
      { x: 0.08, y: 0.08, w: 0.84, h: 0.42, holes: [{ x: 0.5, y: 0.5 }] },
    ]),
    choices: [
      choicePaper([{ x: 0.5, y: 0.29 }]),
      choicePaper([
        { x: 0.5, y: 0.29 },
        { x: 0.5, y: 0.71 },
      ]),
      choicePaper([
        { x: 0.29, y: 0.5 },
        { x: 0.71, y: 0.5 },
      ]),
      choicePaper([
        { x: 0.29, y: 0.29 },
        { x: 0.71, y: 0.29 },
        { x: 0.29, y: 0.71 },
        { x: 0.71, y: 0.71 },
      ]),
      choicePaper([
        { x: 0.5, y: 0.29 },
        { x: 0.5, y: 0.5 },
        { x: 0.5, y: 0.71 },
      ]),
    ],
    answer: 1,
    explain:
      "The paper is folded once in half, so there are two layers. One hole through two layers becomes two holes, mirrored across the horizontal crease.",
  },
  {
    id: "pf-2",
    battery: "nonverbal",
    subtest: "paper-folding",
    prompt: "The square is folded and a hole is punched. Choose how the paper looks when it is unfolded.",
    visual: fold([
      { x: 0.08, y: 0.08, w: 0.84, h: 0.84, foldLine: "v", foldArrow: "left" },
      { x: 0.08, y: 0.08, w: 0.42, h: 0.84, holes: [{ x: 0.55, y: 0.28 }] },
    ]),
    choices: [
      choicePaper([{ x: 0.31, y: 0.31 }]),
      choicePaper([
        { x: 0.31, y: 0.31 },
        { x: 0.31, y: 0.69 },
      ]),
      choicePaper([
        { x: 0.31, y: 0.31 },
        { x: 0.69, y: 0.31 },
      ]),
      choicePaper([
        { x: 0.31, y: 0.69 },
        { x: 0.69, y: 0.69 },
      ]),
      choicePaper([
        { x: 0.31, y: 0.31 },
        { x: 0.69, y: 0.31 },
        { x: 0.31, y: 0.69 },
        { x: 0.69, y: 0.69 },
      ]),
    ],
    answer: 2,
    explain:
      "One fold from right to left makes two layers. The hole is mirrored across the vertical crease, so two holes appear on the same row.",
  },
  {
    id: "pf-3",
    battery: "nonverbal",
    subtest: "paper-folding",
    prompt: "The square is folded twice and a hole is punched. Choose how the paper looks when it is unfolded.",
    visual: fold([
      { x: 0.08, y: 0.08, w: 0.84, h: 0.84, foldLine: "h", foldArrow: "up" },
      { x: 0.08, y: 0.08, w: 0.84, h: 0.42, foldLine: "v", foldArrow: "left" },
      { x: 0.08, y: 0.08, w: 0.42, h: 0.42, holes: [{ x: 0.5, y: 0.5 }] },
    ]),
    choices: [
      choicePaper([
        { x: 0.29, y: 0.29 },
        { x: 0.71, y: 0.29 },
      ]),
      choicePaper([
        { x: 0.29, y: 0.29 },
        { x: 0.29, y: 0.71 },
      ]),
      choicePaper([
        { x: 0.29, y: 0.29 },
        { x: 0.71, y: 0.29 },
        { x: 0.29, y: 0.71 },
        { x: 0.71, y: 0.71 },
      ]),
      choicePaper([{ x: 0.5, y: 0.5 }]),
      choicePaper([
        { x: 0.29, y: 0.5 },
        { x: 0.71, y: 0.5 },
        { x: 0.5, y: 0.29 },
        { x: 0.5, y: 0.71 },
      ]),
    ],
    answer: 2,
    explain:
      "Two folds make four layers. One hole through four layers becomes four holes, mirrored across both the horizontal and vertical creases.",
  },
  {
    id: "pf-4",
    battery: "nonverbal",
    subtest: "paper-folding",
    prompt: "The square is folded and holes are punched. Choose how the paper looks when it is unfolded.",
    visual: fold([
      { x: 0.08, y: 0.08, w: 0.84, h: 0.84, foldLine: "v", foldArrow: "right" },
      {
        x: 0.5,
        y: 0.08,
        w: 0.42,
        h: 0.84,
        holes: [
          { x: 0.55, y: 0.28 },
          { x: 0.55, y: 0.72 },
        ],
      },
    ]),
    choices: [
      choicePaper([
        { x: 0.73, y: 0.31 },
        { x: 0.73, y: 0.69 },
      ]),
      choicePaper([
        { x: 0.27, y: 0.31 },
        { x: 0.73, y: 0.31 },
        { x: 0.27, y: 0.69 },
        { x: 0.73, y: 0.69 },
      ]),
      choicePaper([
        { x: 0.27, y: 0.31 },
        { x: 0.73, y: 0.31 },
      ]),
      choicePaper([
        { x: 0.5, y: 0.31 },
        { x: 0.5, y: 0.69 },
      ]),
      choicePaper([
        { x: 0.27, y: 0.5 },
        { x: 0.73, y: 0.5 },
        { x: 0.5, y: 0.31 },
        { x: 0.5, y: 0.69 },
      ]),
    ],
    answer: 1,
    explain:
      "Two holes through two layers become four holes. Each hole is copied across the vertical fold, so there are two on the left and two on the right.",
  },
  {
    id: "pf-5",
    battery: "nonverbal",
    subtest: "paper-folding",
    prompt: "The square is folded and a hole is punched. Choose how the paper looks when it is unfolded.",
    visual: fold([
      { x: 0.08, y: 0.08, w: 0.84, h: 0.84, foldLine: "h", foldArrow: "down" },
      { x: 0.08, y: 0.5, w: 0.84, h: 0.42, holes: [{ x: 0.5, y: 0.55 }] },
    ]),
    choices: [
      choicePaper([
        { x: 0.5, y: 0.27 },
        { x: 0.5, y: 0.73 },
      ]),
      choicePaper([{ x: 0.5, y: 0.73 }]),
      choicePaper([
        { x: 0.27, y: 0.73 },
        { x: 0.73, y: 0.73 },
      ]),
      choicePaper([
        { x: 0.5, y: 0.5 },
        { x: 0.5, y: 0.73 },
      ]),
      choicePaper([
        { x: 0.27, y: 0.27 },
        { x: 0.73, y: 0.27 },
        { x: 0.27, y: 0.73 },
        { x: 0.73, y: 0.73 },
      ]),
    ],
    answer: 0,
    explain:
      "Folding the top down makes two layers. The hole near the middle of the remaining half is mirrored above the crease, giving two holes in a vertical pair.",
  },
  {
    id: "pf-6",
    battery: "nonverbal",
    subtest: "paper-folding",
    prompt: "The square is folded twice and a hole is punched. Choose how the paper looks when it is unfolded.",
    visual: fold([
      { x: 0.08, y: 0.08, w: 0.84, h: 0.84, foldLine: "v", foldArrow: "left" },
      { x: 0.08, y: 0.08, w: 0.42, h: 0.84, foldLine: "h", foldArrow: "up" },
      { x: 0.08, y: 0.08, w: 0.42, h: 0.42, holes: [{ x: 0.28, y: 0.28 }] },
    ]),
    choices: [
      choicePaper([
        { x: 0.2, y: 0.2 },
        { x: 0.8, y: 0.2 },
      ]),
      choicePaper([
        { x: 0.2, y: 0.2 },
        { x: 0.2, y: 0.8 },
        { x: 0.8, y: 0.2 },
        { x: 0.8, y: 0.8 },
      ]),
      choicePaper([{ x: 0.2, y: 0.2 }]),
      choicePaper([
        { x: 0.2, y: 0.2 },
        { x: 0.5, y: 0.5 },
        { x: 0.8, y: 0.8 },
      ]),
      choicePaper([
        { x: 0.5, y: 0.2 },
        { x: 0.5, y: 0.8 },
        { x: 0.2, y: 0.5 },
        { x: 0.8, y: 0.5 },
      ]),
    ],
    answer: 1,
    explain:
      "A hole near the outer corner of a twice-folded packet is copied into all four corners when the paper is opened.",
  },
  {
    id: "pf-7",
    battery: "nonverbal",
    subtest: "paper-folding",
    prompt: "The square is folded and holes are punched. Choose how the paper looks when it is unfolded.",
    visual: fold([
      { x: 0.08, y: 0.08, w: 0.84, h: 0.84, foldLine: "h", foldArrow: "up" },
      {
        x: 0.08,
        y: 0.08,
        w: 0.84,
        h: 0.42,
        holes: [
          { x: 0.28, y: 0.45 },
          { x: 0.72, y: 0.45 },
        ],
      },
    ]),
    choices: [
      choicePaper([
        { x: 0.31, y: 0.27 },
        { x: 0.69, y: 0.27 },
      ]),
      choicePaper([
        { x: 0.31, y: 0.27 },
        { x: 0.69, y: 0.27 },
        { x: 0.31, y: 0.73 },
        { x: 0.69, y: 0.73 },
      ]),
      choicePaper([
        { x: 0.31, y: 0.5 },
        { x: 0.69, y: 0.5 },
      ]),
      choicePaper([
        { x: 0.5, y: 0.27 },
        { x: 0.5, y: 0.73 },
      ]),
      choicePaper([
        { x: 0.31, y: 0.27 },
        { x: 0.69, y: 0.73 },
      ]),
    ],
    answer: 1,
    explain:
      "Two holes through two layers become four holes. Both holes sit near the crease, so the unfolded paper has a matching pair above and below the middle line.",
  },
  {
    id: "pf-8",
    battery: "nonverbal",
    subtest: "paper-folding",
    prompt: "The square is folded twice and holes are punched. Choose how the paper looks when it is unfolded.",
    visual: fold([
      { x: 0.08, y: 0.08, w: 0.84, h: 0.84, foldLine: "h", foldArrow: "up" },
      { x: 0.08, y: 0.08, w: 0.84, h: 0.42, foldLine: "v", foldArrow: "left" },
      {
        x: 0.08,
        y: 0.08,
        w: 0.42,
        h: 0.42,
        holes: [
          { x: 0.35, y: 0.65 },
          { x: 0.7, y: 0.35 },
        ],
      },
    ]),
    choices: [
      choicePaper([
        { x: 0.23, y: 0.35 },
        { x: 0.37, y: 0.23 },
        { x: 0.63, y: 0.23 },
        { x: 0.77, y: 0.35 },
      ]),
      choicePaper([
        { x: 0.23, y: 0.35 },
        { x: 0.37, y: 0.23 },
      ]),
      choicePaper([
        { x: 0.23, y: 0.35 },
        { x: 0.37, y: 0.23 },
        { x: 0.63, y: 0.23 },
        { x: 0.77, y: 0.35 },
        { x: 0.23, y: 0.65 },
        { x: 0.37, y: 0.77 },
        { x: 0.63, y: 0.77 },
        { x: 0.77, y: 0.65 },
      ]),
      choicePaper([
        { x: 0.5, y: 0.29 },
        { x: 0.5, y: 0.71 },
        { x: 0.29, y: 0.5 },
        { x: 0.71, y: 0.5 },
      ]),
      choicePaper([
        { x: 0.29, y: 0.29 },
        { x: 0.71, y: 0.29 },
        { x: 0.29, y: 0.71 },
        { x: 0.71, y: 0.71 },
      ]),
    ],
    answer: 2,
    explain:
      "Two holes through four layers become eight holes. Each punch is mirrored across both creases, making a four-way symmetric pattern.",
  },
];


/* =========================================
   Bottom-Anchored Genealogy Layout
   ========================================= */

// Positions are proportional to the canvas.
// This keeps the genealogy responsive.

const layoutPositions = {

    /* Original intellectual lineage */

    giddings: { x: 0.24, y: 0.12 },
    chapin:   { x: 0.24, y: 0.21 },
    sewell:   { x: 0.24, y: 0.30 },
    haller:   { x: 0.24, y: 0.39 },
    portes:   { x: 0.24, y: 0.48 },
    itzigsohn:{ x: 0.24, y: 0.58 },

    /* José's mentorship branches */

    "rodriguez-muniz": { x: 0.15, y: 0.74 },
    hammer:            { x: 0.36, y: 0.74 },

    /* Second intellectual lineage */

    ogles:                  { x: 0.77, y: 0.14 },
    "william-julius-wilson": { x: 0.77, y: 0.33 },
    pattillo:               { x: 0.77, y: 0.52 },
    "lara-millan":           { x: 0.77, y: 0.74 },

    /* Current scholar */

    julio: { x: 0.50, y: 0.91 }

};


// Assign initial coordinates

nodeData.forEach(d => {

    const position = layoutPositions[d.id];

    d.x = position.x * width;
    d.y = position.y * height;

});


// Remove the old center-directed force.
// Pull nodes toward their intended positions instead.

const simulation = d3.forceSimulation(nodeData)

    .force(
        "link",
        d3.forceLink(linkData)
            .id(d => d.id)
            .distance(65)
            .strength(0.12)
    )

    .force(
        "charge",
        d3.forceManyBody()
            .strength(-35)
    )

    .force(
        "position-x",
        d3.forceX(d => layoutPositions[d.id].x * width)
            .strength(1.2)
    )

    .force(
        "position-y",
        d3.forceY(d => layoutPositions[d.id].y * height)
            .strength(1.2)
    )

    .force(
        "collision",
        d3.forceCollide()
            .radius(29)
            .strength(0.9)
    )

    .on("tick", ticked);

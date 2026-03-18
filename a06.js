// 
// a06.js
// Skeleton for CSC444 Assignment 06, Fall 2024
// Joshua A. Levine <josh@arizona.edu>
// Implementation edits by:
// Adam Tilkens <adamtilkens@arizona.edu>
//
// This file provides the skeleton code for you to write for A06.  It
// provides partial implementations for a number of functions you will
// implement to visualize scatteplots of the penguins dataset with joint
// interactions
//
// Your main task is to complete the functions:
// (1) makeScatterplot(), which is used to generically create plots
// (2) onBrush(), which is the callback used to interact 
//
// You will also need to implement the logic for responding to selection
//



////////////////////////////////////////////////////////////////////////
// Global variables for the dataset and brushes

let data = penguins;

// brush1 and brush2 will store the extents of the brushes,
// if brushes exist respectively on scatterplot 1 and 2.
//
// if either brush does not exist, brush1 and brush2 will
// hold the null value.

let brush1 = null;
let brush2 = null;

const margin = {top: 20, right: 20, bottom: 55, left: 70};
const labelSize = 18;

// Penguin Species -> Color Mapping
const mapPeng = new Map();
mapPeng.set('Adelie', 'purple');
mapPeng.set('Chinstrap', 'blue');
mapPeng.set('Gentoo', 'green');

let selectedID = null;



////////////////////////////////////////////////////////////////////////
// xAccessor and yAccessor allow this to be generic to different data
// fields
function makeScatterplot(sel, xAccessor, yAccessor,labelText)
{
  let width = 500;
  let height = 500;
  
  let svg = sel
    .append("svg")
    .attr("width", width).attr("height", height);

  let xmin = d3.min(data, xAccessor);
  let xmax = d3.max(data, xAccessor);
  
  let ymin = d3.min(data, yAccessor);
  let ymax = d3.max(data, yAccessor);

  // create scales
  let xScale = d3.scaleLinear()
                .domain([xmin,xmax])
                .range([margin.left, width - margin.right]); 

  let yScale = d3.scaleLinear()
                .domain([ymin,ymax])
                .range([height - margin.bottom, margin.top]);
   

  
  let brush = d3.brush();
  
  svg.append("g")
    .attr("class", "brush")
    .call(brush);



  let circles = svg.append("g")
    .selectAll("circle")
    .data(data)
    .enter()
    .append('circle')
      .attr('cx', function(d,i) { return xScale(xAccessor(d,i))})
      .attr('cy', function(d,i) { return yScale(yAccessor(d,i))})
      .attr('r',7)
      .attr('fill',function(d) { return mapPeng.get(d.species)}) 
      .style('opacity', 0.5)
      .attr('id',function(d,i) {return 'peng' + i})
      // Custom attribute for peng lookup
      .attr('Pnum', function(d,i){return i;})   
    .on('click', function(){
      // Revert customizations from currently selected ID
      d3.selectAll('#' + selectedID)
        .attr('r',7)
        .style('stroke-width',null)
        .style('opacity',0.5);
      
      // Update Selection ID
      selectedID = d3.select(this).attr('id');

      console.log(selectedID);
      // Stylize elements with corresponding ID
      d3.selectAll('#' + selectedID)
        .attr('r',15)
        .style('stroke-width',3)
        .style('opacity',1);


      // Update HTML Table Text
      let penguinNumber = d3.select(this).attr('Pnum');
      d3.select('#table-bill_length').text(data[penguinNumber].bill_length + ' mm');
      d3.select('#table-bill_depth').text(data[penguinNumber].bill_depth + ' mm');
      d3.select('#table-flipper_length').text(data[penguinNumber].flipper_length + ' mm');
      d3.select('#table-body_mass').text(data[penguinNumber].body_mass + ' g');
      d3.select('#table-species').text(data[penguinNumber].species);
    });


  // finish writing the circle creation here.
  // this *must* be done *after* adding the brush group.


  // add code to draw the axes / axes labels

  let xAxis = d3.axisBottom(xScale); // create an axis object for the x axis
  svg.append('g')
    .attr('transform', 'translate(0,'+ (height - margin.bottom + 5) + ')')
    .call(xAxis);


  svg.append('text')
      .attr('x', 280)
      .attr('y', 490)
      .attr('font-size', labelSize)
      .style('text-anchor', 'middle')
      .style('font-weight', 'bold')
      .text(labelText.x);

 
  let yAxis = d3.axisLeft(yScale); // create an axis object for the y axis
  svg.append('g')
    .attr('transform', 'translate(' + 60 + ',0)')
    .call(yAxis);

  svg.append('text')
      .attr('x', -230)    
      .attr('y', 20)
      .attr('transform', 'rotate(-90)')
      .attr('font-size', labelSize)
      .style('text-anchor', 'middle')
      .style('font-weight', 'bold')
      .text(labelText.y);




  // finally, return a plot object for global use in the brushes,
  // feel free to change this interface
  return {
    svg: svg,
    brush: brush,
    xScale: xScale,
    yScale: yScale
  };
}

////////////////////////////////////////////////////////////////////////
// Setup plots

plot1 = makeScatterplot(d3.select("#scatterplot_1"),
                        function(d) { return d.bill_length; },
                        function(d) { return d.bill_depth; },
                        {x: 'Bill Length (millimeters)',y:'Bill Depth (millimeters)'});

plot2 = makeScatterplot(d3.select("#scatterplot_2"),
                        function(d) { return d.flipper_length; },
                        function(d) { return d.body_mass; },
                        {x: 'Flipper Length (millimeters)',y:'Body Mass (grams)'});

////////////////////////////////////////////////////////////////////////
// Callback during brushing

function onBrush() {
  let allCircles = d3.select("body").selectAll("circle");
  if (brush1 === null && brush2 === null) {
    // Revert any stylization changes
    allCircles
    .attr('stroke', null)
    .attr('stroke-width',null)
    .style('opacity', 0.5);

    // ...but keep our selected node's unique attributes
    d3.selectAll('#' + selectedID)
    .attr('r',15)
    .style('stroke-width', 3)
    .style('opacity', 1);

    return;
  }
  
  // Selection filter function
  function isSelected(d) {
    var x1 = plot1.xScale(d.bill_length);
    var y1 = plot1.yScale(d.bill_depth);

    var x2 = plot2.xScale(d.flipper_length);
    var y2 = plot2.yScale(d.body_mass);

    // Booleans
    var b1,b2;

    // If relevant brush is in use, verify data point is within range.
    
    if (brush1 != null){
      if (brush1[0][0] <= x1 && brush1[1][0] >= x1 &&
          brush1[0][1] <= y1 && brush1[1][1] >= y1){
            b1 = true;
          } else{
            b1 = false;
          }
    } else{
      b1 = true;
    }

    if (brush2 != null){
      if (brush2[0][0] <= x2 && brush2[1][0] >= x2 &&
          brush2[0][1] <= y2 && brush2[1][1] >= y2){
            b2 = true;
          } else{
            b2 = false;
          }
    } else{
      b2 = true;
    }
    
    // Satisfy selection requirements for both brushes.
    return b1 && b2;
  }
  
  let selected = allCircles
    .filter(isSelected);
  let notSelected = allCircles
    .filter(function(d) { return !isSelected(d); });

  // selected and notSelected are d3 selections, write code to set their
  // attributes as per the assignment specification.
  
  // Stylize selected nodes
  selected
    .attr('stroke','black')
    .attr('stroke-width', 2)
    .style('opacity', 0.85);

  // Ensure all non-selected nodes are reverted to default
  notSelected
    .attr('stroke', null)
    .attr('stroke-width',null)
    .style('opacity', 0.5);

  // ... but keep our selected node's unique attributes
  d3.selectAll('#' + selectedID)
    .attr('r',15)
    .style('stroke-width',3)
    .style('opacity', 1);


}



////////////////////////////////////////////////////////////////////////
//
// d3 brush selection
//
// The "selection" of a brush is the range of values in either of the
// dimensions that an existing brush corresponds to. The brush selection
// is available in the event.selection object.
// 
//   e = event.selection
//   e[0][0] is the minimum value in the x axis of the brush
//   e[1][0] is the maximum value in the x axis of the brush
//   e[0][1] is the minimum value in the y axis of the brush
//   e[1][1] is the maximum value in the y axis of the brush
//
// The most important thing to know about the brush selection is that
// it stores values in *PIXEL UNITS*. Your logic for highlighting
// points, however, is not based on pixel units: it's based on data
// units.
//
// In order to convert between the two of them, remember that you have
// the d3 scales you created with the makeScatterplot function above.
//
// It is not necessary to use, but you might also find it helpful to
// know that d3 scales have a function to *invert* a mapping: if you
// create a scale like this:
//
//  s = d3.scaleLinear().domain([5, 10]).range([0, 100])
//
// then s(7.5) === 50, and s.invert(50) === 7.5. In other words, the
// scale object has a method invert(), which converts a value in the
// range to a value in the domain. This is exactly what you will need
// to use in order to convert pixel units back to data units.
//
//
// NOTE: You should not have to change any of the following:

function updateBrush1(event) {
  brush1 = event.selection;
  onBrush();
}

function updateBrush2(event) {
  brush2 = event.selection;
  onBrush();
}

plot1.brush
  .on("brush", updateBrush1)
  .on("end", updateBrush1);

plot2.brush
  .on("brush", updateBrush2)
  .on("end", updateBrush2);



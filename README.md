A06 -- Linked Views, Brushing
------------

Author: Adam Tilkens [EMAIL](mailto:adamtilkens@arizona.edu)  
Date: October 20th, 2024


## Notes

Drag-Selecting in a single graph will highlight data points in both views.
Drag-Selecting again in the opposing graph will cause only data points in BOTH 
    selections to become highlighted.


Clicking on a specific data point will enlarge it and fill the text information
on the side with information specific to the relevant penguin.



## Included files

* index.html - skeleton HTML file.
* a06.js - Primary JavaScript File.
* penguins.js - Penguin Data used as graph basis.
* d3.js - D3 library supplying core functionality.



## References

https://www.d3indepth.com/axes/
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
https://stackoverflow.com/questions/15322556/how-to-remove-an-attribute-in-d3-js
https://d3-graph-gallery.com/graph/interactivity_brush.html


















#
#                                     ooo
#                                ooo$$$$$$$$$$$oo
#                             o$$$$$$$$$$$$$$$$$$$ooo
#                           o$$$$$$$$$$$$$$$$$"$$$$$$$oo
#                        o$$$$$$$$$$$$$$$$$$$  o $$$$$$$$$$$$$$oooo
#                       o$$$$"""$$$$$$$$$$$$$oooo$$$$$$$$$$$$$"""
#                     oo$""      "$$$$$$$$$$$$$$$$$$$$$$$$"
#                    o$$          $$$$$$$$$$$$$$$$$$$$$$"
#                   o$$            $$$$$$$$$$$$$$$$$$$$
#                 o$$$$             $$$$$$$$$$$$$$$$$"
#                o$$$$$$oooooooo "                $"
#               $$$$$$$$$$$$$$"
#              $$$$$$$$$$$$$$
#             o$$$$$$$$$$$$$                         o
#            o$$$$$$$$$$$$$                           o
#           o$$$$$$$$$$$$$$                            "o
#          o$$$$$$$$$$$$$$$                             "o
#         o$$$$$$$$$$$$$$$$                              $
#        o$$$$$$$$$$$$$$$$"                              "
#        $$$$$$$$$$$$$$$$$                                $
#       o$$$$$$$$$$$$$$$$$                                $
#       $$$$$$$$$$$$$$$$$                                 $
#      $$$$$$$$$$$$$$$$$$                                 "
#      $$$$$$$$$$$$$$$$$                                   $
#     $$$$$$$$$$$$$$$$$                                    $
#     $$$$$$$$$$$$$$$$"                                    $$
#    $$$$$$$$$$$$$$$$$                                      $o
#    $$$$$$$$$$$$$$$$$                                      $$
#   $$$$$$$$$$$$$$$$$$                                       $
#   $$$$$$$$$$$$$$$$$$o                                      $$
#  $$$$$$$$$$$$$$$$$$$$o                                     $$
#  $$$$$$$$$$$$$$$$$$$$$$o                                   "$
#  $$$$$$$$$$$$$$$$$$$$$$$$o                                  $
# $$$$$$$$$$$$$$$$$$$$$$$$$$$                                 $$
# $$$$$$$$$$$$$$$$$$$$$$$$$$$$                                $$
# $$$$$$$$$$$$$$$$$$$$$$$$$$$$$                               $$
# $$$$$$$$$$$$$$$$$$$$$$$$$$$$$o                              $$
# $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$o                             $$
# $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$                             $$
# $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$                             $"
# $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$                            $$
# $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$                            $"
# $$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$                            $
#  $$$$$$$$$$$$$$$$$$$$$$$$$$$$$                            o$
#  $$$$$$$$$$$$$$$$$$$$$$$$$$$$$                            $"
#  $$$$$$$$$$$$$$$$$$$$$$$$$$$$"                            $
#  $$$$$$$$$$$$$$$$$$$$$$$$$$$"                             $
#   $$$$$$$$$$$$$$$$$$$$$$$$$"                             $$
#   $$$$$$$$$$$$$$$$$$$$$$$$"                              $$
#   $$$$$$$$$$$$$$$$$$$$$$$                                $$
#    $$$$$$$$$$$$$$$$$$$$$                                o$$
#    $$$$$$$$$$$$$$$$$$$$                                 $$"
#    "$$$$$$$$$$$$$$$$$$                                  $$
#     $$$$$$$$$$$$$$$$$                                  o$$
#     "$$$$$$$$$$$$$$$"                                  $$
#      $$$$$$$$$$$$$$$                                   $$
#      "$$$$$$$$$$$$$"                                  o$
#       $$$$$$$$$$$$"                                   $$
#       $$$$$$$$$$$"                                    $$
#        $$$$$$$$$"                                    $$"
#        $$$$$$$$$                                     $$
#        "$$$$$$$"                                    $$
#         $$$$$$$o                                    $"
#        o$$$$$$$$                                   $$
#        $$$$$$$$$                                   $$
#       o$$$$$$$$$                                   $"
#       $$$$$$$$$$                                  $$
#       "$$$$$$$$$                                o$""
#        "$$$$$$$$                          ooooo$$oo
#           ""$$$$$o                oooo$$$$$$$$$$$$$$ooo
#              "$$$$$$ooooooo     """""""""$$$""""$$o   ""
#                                                   "
#
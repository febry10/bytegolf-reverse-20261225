# Byte Golf: reverse every line

Reverses the code points of every line, keeping line order. Reads the single
file in `/input`, writes the reversed lines to `/output`.

How: reverse the whole text by code points, split on LF, put the lines back in
order, and add the final LF when the input had none. Empty input writes an
empty file. Runs on Node 22, standard library only.

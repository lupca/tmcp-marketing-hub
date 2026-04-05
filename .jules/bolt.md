## 2026-04-05 - [O(1) events lookup in CalendarPage]
 **Learning:** O(N*M) nested filtering inside map blocks can be a performance drag in Calendar grids. Generating an O(1) dictionary in useMemo beforehand dramatically reduces operations.
 **Action:** Always look to replace '.filter' within mapping loops rendering calendar/grid elements with a dictionary pattern computed once via useMemo.

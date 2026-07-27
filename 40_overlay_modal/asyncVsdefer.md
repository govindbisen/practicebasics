| Attribute         | Behavior                                                                               |
| ----------------- | -------------------------------------------------------------------------------------- |
| Normal `<script>` | HTML parsing stop → JS execute → HTML continue                                         |
| `defer`           | HTML parse first → JS execute after DOM ready                                          |
| `async`           | HTML & JS download together, JS executes immediately when ready (order not guaranteed) |

# append() vs appendChild()

| Feature                | `append()`     | `appendChild()`           |
| ---------------------- | -------------- | ------------------------- |
| Adds multiple elements | ✅ Yes          | ❌ No                      |
| Accepts text/string    | ✅ Yes          | ❌ No (Node only)          |
| Accepts DOM Nodes      | ✅ Yes          | ✅ Yes                     |
| Return value           | `undefined`    | Returns the appended node |
| API                    | Modern DOM API | Older DOM API             |

## append()

**Definition:** Adds one or more nodes or text to the end of an element.

```javascript
const div = document.createElement("div");

div.append("Hello");

const h1 = document.createElement("h1");
const p = document.createElement("p");

div.append(h1, p, "World");
```

---

## appendChild()

**Definition:** Adds a single DOM node to the end of an element.

```javascript
const div = document.createElement("div");
const h1 = document.createElement("h1");

div.appendChild(h1);
```

Adding text requires a text node:

```javascript
const text = document.createTextNode("Hello");
div.appendChild(text);
```

---

## Interview Points

* `append()` → Modern, supports **multiple nodes + text**.
* `appendChild()` → Older API, supports **only one DOM node**.
* `appendChild("Hello")` ❌ Throws an error.
* Prefer **`append()`** in modern JavaScript unless working with legacy code.

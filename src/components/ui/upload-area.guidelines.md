## Guidelines

An upload area is a large tap target that opens the file picker, or the camera on a phone.

**Use it** when adding a file is the main task on the screen, such as a photo. For a small attachment next to other fields, a Button that opens the picker takes less room.

| Variant | Use it for |
| --- | --- |
| Default | Any file. Set `accept` to the types allowed. |
| Camera | Taking a photo there and then. Set `capture`. |
| With Preview | Once a file is picked. Show it, and let users tap to replace it. |
| Disabled | Uploads aren't possible now. Say why in the hint. |

**Do**

- Write the title as an action: "Take or choose a photo".
- Put limits in the hint: types, size.
- Show the file once it is picked.

**Don't**

- Rely on drag and drop alone. Phones can't drag.
- Hide the file input in a way that removes it from the keyboard order.

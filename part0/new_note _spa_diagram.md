```mermaid

sequenceDiagram
    participant browser
    participant server

    note right of browser: user submit new note
    note right of browser: prevent default form submission
    note right of browser: create new note object and add to notes list ( notes.push(note) )
    note right of browser: rerenders the note list

    browser->>server: POST https://studies.cs.helsinki.fi/exampleapp/new_note_spa
    activate server
    note right of browser: data is sent as JSON string  
    server-->>browser: HTTP status code 201 ( Created )
    deactivate server

    note right of browser: browser stays on the same page

```
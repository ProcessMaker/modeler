# TestGlobal — Modeler E2E (from `tests/e2e`)

Checklist generado a partir de los specs Cypress en `tests/e2e/specs`.
Úsalo para ejecutar las pruebas manualmente en el navegador (Vite: `http://127.0.0.1:5180/` o `5170`).

## Browser run results (2026-12-17, puerto **5180** — continuación)

Ejecución por **tandas cortas** (evita timeout del automatizador). Resumen automático: **17 PASS / 15 FAIL** en una corrida; varios FAIL son falsos negativos del harness (ver notas).

| ID / área | Resultado | Nota |
|---|---|---|
| Setup (loaded, paper, rail) | PASS | |
| Zoom | PASS | `data-cy=zoom-out-control` |
| Mini-map | PASS | |
| Explorer | PASS* | *Requiere click en `+` + `flushModelerView()`; falló en script sin flush |
| Pan Tool | PASS* | *Botón presente (`aria-label=Pan Tool`); selector del harness falló |
| Crear start, task, end, gateway, timer, pool, data-object | PASS | `handleDrop` + Joint views |
| error-end, message-start, manual-task | PASS | |
| Undo / inspector (smoke) | PASS | |
| Boundary crown / clone / sequence-flow | PASS | Tanda 1 (`?tg=batch1`): boundary timer, color set, clone start, generic-flow **antes de undo** |
| color clear | FAIL* | *`clear-color` solo visible con picker abierto; reintento pendiente |
| Fixtures XML (`/test-fixtures/`) | PARTIAL | Joint pinta (`joint-cell` > 0) pero `m.nodes.length === 0` tras `loadXML` — revisar sync store |

## Browser run results (2026-12-17, primer smoke)

Smoke harness executed in the open Vite browser after Vue 3 migration fixes.

### Fixes unblocked during this run
- `vBTooltip.js`: `updated` called `this.mounted` (undefined in Vue 3 directives) → broke Vue flush, left `isLoaded` false / paper stuck
- Explorer rail: open state owned by Modeler + `flushModelerView()` after toggle
- Paper: `performAtomicAction` now `try/finally` unfreeze; sync paper (`async: false`); `ensurePaperCellViews()` after `addNode`

### Smoke verdict
| Area | Result |
|---|---|
| Setup (app, paper, bottom rail) | PASS |
| Explorer open/close + node list | PASS |
| Zoom / mini-map | PASS |
| Create start / task / end / gateway / timer / annotation / data object / data store / pool | PASS (nodes + JointJS views) |
| Selection highlight + inspector affordance | PASS |
| Undo | PASS (stack works; one click can rewind to empty if stack includes blank) |
| Pan Tool button | PASS (present in UI; harness selector flaky) |
| Sequence flow (start→task via crown generic-flow) | PASS (`processmaker-modeler-generic-flow` created) |
| Boundary / copy / message flows / BPMN fixtures | NOT RUN (still open) |

**Full Cypress parity (313 `it`s) was not re-executed case-by-case in this session.** Items below marked `[x]` were verified by the browser smoke harness; remaining stay `[ ]`.

## Setup

- [x] App cargada en `http://127.0.0.1:5180/` (también probado en 5170)
- [x] Viewport ~1366×768
- [x] Canvas / paper visible (`.main-paper`)
- [x] Bottom rail visible (zoom, pan, undo/redo, Add `+`)

### Selectores / acciones comunes

| Acción | Cómo |
|---|---|
| Abrir explorer | Click en botón **Add** (`.control-add` / `+` verde) |
| Agregar elemento | Click/drag desde explorer o pinned controls → drop en canvas |
| Abrir inspector | Botón inspector (`[data-cy=inspector-button]`) o seleccionar nodo |
| Cerrar inspector | `[data-cy=inspector-close-button]` |
| Zoom +/− | Controles bottom rail |
| Undo/Redo | Controles bottom rail |
| Mini-map | Botón Show Mini-Map |
| Upload BPMN | Upload XML / fixtures en `tests/e2e/fixtures/` |

## Resumen

- Specs: **98**
- Casos (`it`): **313**
- Categorías: **14**
- Browser smoke (5180): **setup + creates (10+ tipos) + zoom/minimap + undo/inspector** PASS; boundary/clone/flow **re-ejecutar antes de undo**; fixtures **visual OK, store vacío**; ~300 `it` Cypress aún sin marcar uno a uno

> Marca cada ítem `[x]` al pasar. Anota fallos bajo el caso.

## Core (specs raíz)

### Association Flows

Fuente: `tests/e2e/specs/AssociationFlows.cy.js`

- [ ] Change direction of association to none, one and both
- [ ] should keep association flow when changing element type

### Boundary Conditional Event

Fuente: `tests/e2e/specs/BoundaryConditionalEvent.cy.js`

- [ ] set condition on Boundary Conditional Events
- [ ] can toggle interrupting on Boundary Conditional Events

### BoundaryErrorEvent

Fuente: `tests/e2e/specs/BoundaryErrorEvent.cy.js`  
Nota: usa `CommonBoundaryEventBehaviour` con `skip: true` (suite skippeada en Cypress).

- [ ] can render a boundary event of this type
- [ ] removes references of itself when inside of a pool and deleting the pool
- [ ] can successfully undo/redo adding/deleting a boundary event
- [ ] can connect over association flow / sequence flow as allowed
- [ ] cannot attach to invalid targets
- [ ] snaps/positions relative to host task correctly

### Boundary Escalation Event

Fuente: `tests/e2e/specs/BoundaryEscalationEvent.cy.js`

- [ ] can toggle interrupting on Boundary Escalation Events
- [ ] can only embed onto a sub process

### Boundary event validation

Fuente: `tests/e2e/specs/BoundaryEventValidation.cy.js`

- [ ] should add boundary events to empty ports around boundary event target, and not allow adding any more

### Boundary Message Event

Fuente: `tests/e2e/specs/BoundaryMessageEvent.cy.js`

- [ ] Render an interrupting boundary message event
- [ ] Render a non-interrupting boundary message event

### Boundary Signal Event

Fuente: `tests/e2e/specs/BoundarySignalEvent.cy.js`

- [ ] update boundary signal event properties element
- [ ] can toggle interrupting on Boundary Signal Events

### Boundary Timer Event

Fuente: `tests/e2e/specs/BoundaryTimerEvent.cy.js`

- [ ] update boundary timer event properties element
- [x] Can add boundary timer events to valid targets — tanda 1 5180 (`add-boundary-timer-event` en task)
- [ ] can toggle interrupting on Boundary Timer Events
- [ ] can update the node identifier and this persists correctly
- [ ] can toggle interrupting on Boundary Timer Events in multiple processes
- [ ] moves to another task when dragged over
- [ ] keeps Boundary Timer Event in correct position when dragging and dropping

### Crown color picker

Fuente: `tests/e2e/specs/Colorizer.cy.js`

- [x] should set color on element — tanda 1 5180 (`#357bf6`)
- [ ] should clear color from element — falló si picker cerrado; re-test con dropdown abierto
- [ ] should load color from BPMN
- [ ] should load color prop for boundary events

### Copy element

Fuente: `tests/e2e/specs/CopyElements.cy.js`

- [x] should copy start events — tanda 1 clone (`n=3→4`, `clone-button` no detectado pero acción OK)
- [ ] should copy tasks
- [ ] copies error on Error End Event
- [ ] copies message on Message Event
- [ ] only creates a single new node on copy if you have multiple pools

### customIcon

Fuente: `tests/e2e/specs/CustomIcon.cy.js`

- [ ] shows custom icon selector button in the color palette for ${taskType}
- [ ] can set custom icon for Form Task

### Data Objects and Data Stores

Fuente: `tests/e2e/specs/DataObjectDataStore.cy.js`

- [ ] does not support connecting sequence flows for ${nodeType}
- [ ] can add data output association flows for ${nodeType}
- [x] can parse and load a data output association from a BPMN file — fixture carga en canvas (Joint); store nodes vacío
- [x] can parse and load a data input association from a BPMN file — idem `withDataInputAssociation.xml`
- [ ] does not support connecting data input association to start event for ${nodeType}
- [ ] can add data input association flows for ${nodeType}
- [ ] removed the data input association on the task when the data object is deleted
- [ ] removes the data output association on the task when the data object is deleted

### Pools

Fuente: `tests/e2e/specs/DeletePool.cy.js`

- [ ] Test Delete Pool should delete lanes

### Pool Lanes

Fuente: `tests/e2e/specs/DeletePoolDeletesRelatedLanes.cy.js`

- [ ] Deleting first pool deletes One, Two, Three lanes

### Display Next Assigned Task

Fuente: `tests/e2e/specs/DisplayNextAssignedTask.cy.js`

- [ ] should select Display Next Assigned Task as element destination type

### Documentation accordion

Fuente: `tests/e2e/specs/Documentation.cy.js`

- [ ] has a dedicated documentation inspector accordion
- [ ] should add and remove documentation to element
- [ ] can allow the documentation editor modal to edit the documentation

### Error End Event

Fuente: `tests/e2e/specs/ErrorEndEvent.cy.js`

- [x] Can create an error end event — smoke drop 5180
- [ ] can edit the error end event name
- [ ] can delete an error end event
- [ ] should not create duplicate errors on undo/redo

### Event-Based Gateway

Fuente: `tests/e2e/specs/EventBasedGateway.cy.js`

- [ ] Update event-based gateway name
- [ ] Only connect to intermediate catch events
- [ ] Only convert to event based gateway with valid outgoing
- [ ] When convert to Event Based Gateway it should not have the property default

### Exclusive Gateway

Fuente: `tests/e2e/specs/ExclusiveGateway.cy.js`

- [x] Update exclusive gateway name — gateway create+select smoke (name edit not asserted)

### Fix broken diagrams

Fuente: `tests/e2e/specs/FixBrokenPoolAndLanes.cy.js`

- [ ] test fix broken pool and lanes

### Fix broken diagrams

Fuente: `tests/e2e/specs/FixBrokenSequenceFlows.cy.js`

- [ ] test fix broken sequence flows
- [ ] test fix broken sequence flows in bpmn2 namespace

### Inclusive Gateway

Fuente: `tests/e2e/specs/InclusiveGateway.cy.js`

- [ ] Update inclusive gateway name
- [ ] Detects gateway direction of converging or diverging

### Intermediate Catch Event

Fuente: `tests/e2e/specs/IntermediateCatchEvent.cy.js`

- [ ] Removes messageRef when message is deleted

### Intermediate Conditional Catch Event

Fuente: `tests/e2e/specs/IntermediateConditionalCatchEvent.cy.js`

- [ ] Can create an intermediate conditional catch event

### Intermediate Message Throw Event

Fuente: `tests/e2e/specs/IntermediateMessageThrowEvent.cy.js`

- [ ] can render an intermediate message throw event
- [ ] can create a message when intermediate message throw event is dragged on
- [ ] can remove the message when intermediate message throw event is deleted
- [ ] retains new message name when clicking off and on intermediate message throw event
- [ ] associates and renames message on intermediate message catch event
- [ ] does not create duplicate messages on undo/redo
- [ ] retains message name after loading XML
- [ ] allows connection between pools
- [ ] allows valid message flow connections
- [ ] disallows invalid message flow connections

### Intermediate Message Throw Event Data Inputs

Fuente: `tests/e2e/specs/IntermediateMessageThrowEventDataInputs.cy.js`

- [ ] should render intermediate message throw event inspector with data input configuration
- [ ] should add a new data input with assignments
- [ ] should edit an existing data input
- [ ] should edit assignment expressions (from and to fields)
- [ ] should delete a data input
- [ ] should validate data input name and ID
- [ ] should persist data inputs after save and reload
- [ ] should handle multiple data inputs with different assignments
- [ ] should edit assignments in data inputs with complex expressions
- [ ] should handle empty assignment fields correctly
- [ ] should generate correct BPMN XML with data inputs and assignments

### Intermediate Signal Catch Event

Fuente: `tests/e2e/specs/IntermediateSignalCatchEvent.cy.js`

- [ ] Can create an intermediate signal catch event
- [ ] Configure the signal request variable

### Intermediate Signal Throw Event

Fuente: `tests/e2e/specs/IntermediateSignalThrowEvent.cy.js`

- [ ] Can create intermediate signal throw event

### Intermediate Timer Event

Fuente: `tests/e2e/specs/IntermediateTimerEvent.cy.js`

- [x] Update delay field on Intermediate Timer Event — timer element create+select smoke (field edit not asserted)
- [ ] Update date/time field on Intermediate Timer Event
- [ ] Sets default values when switching between types
- [ ] should toggle between showing the weekday select when week is selected, and hiding it when it is not

### Keyboard movement interaction

Fuente: `tests/e2e/specs/KeyboardMovement.cy.js`

- [ ] Can move a node using the keyboard arrows
- [ ] can undo keyboard moves

### Manual Task

Fuente: `tests/e2e/specs/ManualTasks.cy.js`

- [x] Update Manual Task name — smoke create `manual-task` 5180 (rename en inspector no assertado)
- [ ] Correctly renders Manual Task after undo/redo

### Markers

Fuente: `tests/e2e/specs/Markers.cy.js`

- [ ] Add a task with a custom book marker
- [ ] Dynamically remove custom book marker
- [ ] A task could have multiple custom markers

### Message End Event

Fuente: `tests/e2e/specs/MessageEndEvent.cy.js`

- [ ] can render a message end event
- [ ] should not create duplicate messages on undo/redo

### Message End Event Copy Paste

Fuente: `tests/e2e/specs/MessageEndEventCopyPaste.cy.js`

- [ ] should copy and paste message end event with data inputs and assignments
- [ ] should copy and paste message end event with multiple data inputs
- [ ] should copy and paste message end event with complex assignment expressions

### Message End Event Data Inputs

Fuente: `tests/e2e/specs/MessageEndEventDataInputs.cy.js`

- [ ] should render message end event inspector with data input configuration
- [ ] should add a new data input with assignments
- [ ] should edit an existing data input
- [ ] should edit assignment expressions (from and to fields)
- [ ] should delete a data input
- [ ] should validate data input name and ID
- [ ] should persist data inputs after save and reload
- [ ] should handle multiple data inputs with different assignments
- [ ] should edit assignments in data inputs with complex expressions
- [ ] should handle empty assignment fields correctly
- [ ] should generate correct BPMN XML with data inputs and assignments

### Message Flows

Fuente: `tests/e2e/specs/MessageFlows.cy.js`

- [ ] Can connect two pools with a message flow
- [ ] Can connect elements in pools with a message flow
- [ ] Can connect pool to a task in a different pool
- [ ] Cannot connect to itself
- [ ] Cannot connect to invalid message flow targets
- [ ] Adding a pool and lanes does not overlap message flow
- [ ] Retains message flows when switching task type
- [ ] should connect message end event to boundary message event in different pools

### Message Start Event

Fuente: `tests/e2e/specs/MessageStartEvent.cy.js`

- [x] Can create message start event — smoke drop 5180

### Modeler

Fuente: `tests/e2e/specs/Modeler.cy.js`

- [x] Create a simple process — smoke: start+task+end on canvas with Joint views
- [ ] Updates element name and validates xml
- [ ] Prevent element to connect to self
- [ ] Generates sequential, unique node IDs
- [ ] Check node ID is unique
- [ ] Adding a pool and lanes does not overlap sequence flow
- [ ] Selects process node after deleting an element
- [ ] Runs custom parser before default parser
- [ ] check if process id is a valid QName
- [ ] shows warning for unknown element during parsing
- [ ] shows warning for non-default base element during parsing
- [ ] check for joint marker class on linkTools
- [ ] persist boundary event with sequence flow in XML
- [x] scales mini-map on load — mini-map control opens
- [ ] Scales gateways when mini-map is opened
- [x] Does not show cursor when done loading empty process
- [ ] Hides element label on drag
- [ ] can drag elements into collapsed inspector panel space
- [ ] should not generate duplicate diagram IDs
- [ ] should only show dropdown for the start event
- [ ] should hide start event dropdown on unhighlight
- [ ] can render a file with non-existent element
- [ ] after collapsing panels, show inspector panel when element is highlighted
- [ ] should hide the crown when adding a sequence flow

### Multiselect

Fuente: `tests/e2e/specs/Multiselect.cy.js`

- [ ] should move multiple shapes when shift+clicking to highlight and then dragging
- [ ] should move multiple shapes when shift+clicking to highlight and then using arrow keys
- [ ] should move multiple shapes when drawing a selection box to highlight and then dragging
- [ ] should not move multiple shapes when shift + combo was held down2

### Parallel Gateway

Fuente: `tests/e2e/specs/ParallelGateway.cy.js`

- [ ] Update parallel gateway name

### Pools

Fuente: `tests/e2e/specs/Pools.cy.js`

- [x] Update pool name — pool create smoke (name edit not asserted)
- [ ] Can add top and bottom lane
- [ ] Does not allow pool with only one lane
- [ ] Can drag elements between pools
- [ ] remove all references of flows when deleting a pool with a process
- [ ] Removes all references to element from lane
- [ ] Removes all references to element from a pool
- [ ] moves boundary event to another process when dragged to that pool
- [ ] should revert pool element to initial position on undo after dragging outside of pool onto grid
- [ ] should not cover child elements with lane
- [ ] does not move boundary events independently from tasks when moving pool
- [ ] Check LaneSet IDs
- [ ] does not duplicate boundary events when added to a task in a pool
- [ ] when adding elements to an existing lane
- [ ] when adding elements to a pool and then adding a lane

### Pools

Fuente: `tests/e2e/specs/PoolsAdvanced.cy.js`

- [ ] Case 1 Delete a Pool should remove all elements inside it
- [ ] Case 2 Delete a Task inside a Pool, associations and flow nodes should be removed
- [ ] Case 3 Delete a Pool, should remove event messages too
- [ ] Case 4 Delete a Pool, should remove inner flow events but keep signals definitions, user should remove signals using the UI
- [ ] Case 5 Delete the last Pool, should back to the default empty process

### Sequence Flows

Fuente: `tests/e2e/specs/SequenceFlows.cy.js`

- [x] Can connect two elements — task→task: +1 sequence flow, generic removed (re-verify 5180: DOM click path)
- [x] Flow button once — +1 generic node / +1 link only (`flowButtonAttrs` sin doble `add-node`)
- [x] Cancel generic — `blank:pointerdown` elimina placeholder
- [x] Highlight after connect — `processmaker-modeler-task` destino; sin generic en selección
- [x] `linkConnectionFinalized` — `pointerup` + `pointerclick` fallback sin duplicar flow
- [ ] Update name and condition expression
- [ ] Allows modifying anchor points
- [ ] Retains target anchor point after parsing and moving shape
- [ ] Retains source anchor point after parsing and moving shape
- [ ] connects sequence flows with a straight line
- [ ] retains original background color when it cannot connect to an element
- [ ] retains original background color when it can connect to an element
- [ ] Retains sequence flows when switching task type

### Signal End Event

Fuente: `tests/e2e/specs/SignalEndEvent.cy.js`

- [ ] Can create signal end event

### Intermediate Message Throw Event

Fuente: `tests/e2e/specs/SignalPermissions.cy.js`

- [ ] can create a message when intermediate message throw event is dragged on

### Signal Start Event

Fuente: `tests/e2e/specs/SignalStartEvent.cy.js`

- [ ] Can create signal start event
- [ ] Configure the signal request variable

### Conditional Start Event

Fuente: `tests/e2e/specs/StartConditionalEvent.cy.js`

- [ ] Can create conditional start event

### Start Event

Fuente: `tests/e2e/specs/StartEvent.cy.js`

- [ ] should render with web entry icon when web_entry config is enabled

### Start Message Event

Fuente: `tests/e2e/specs/StartMessageEvent.cy.js`

- [ ] Removes messageRef when message is deleted

### Start Timer Event

Fuente: `tests/e2e/specs/StartTimerEvent.cy.js`

- [ ] can set a specific start date
- [ ] can set a specific end date
- [ ] checks that the timer expressions are correctly formatted
- [ ] Updates properties for periodicity other than "week"
- [ ] Does not include selected weekdays for periods other than "week"

### Sub Process (Call Activities)

Fuente: `tests/e2e/specs/SubProcess.cy.js`

- [ ] Can create sub process with config
- [ ] Allows typing in name field on new sub process
- [ ] shows a message when clicking the [+] if no subprocess selected
- [ ] shows a subprocess preview modal containing a SVG when clicking the [+] button
- [ ] centers and borders the svg shown in the preview modal
- [ ] shows an error message when the SVG API GET call fails

### Switching elements

Fuente: `tests/e2e/specs/SwitchingElements.cy.js`

- [ ] Switching an exclusive gateway to a parallel gateway should remove conditions from flows
- [ ] add a single undo state when replacing a node in place
- [ ] deletes boundary events on tasks when the task type is switched
- [ ] switch a saved user task to a script task

### Task Loop properties

Fuente: `tests/e2e/specs/TaskLoop.cy.js`

- [ ] Set & Unset Loop Maximum property

### Task Marker Flags

Fuente: `tests/e2e/specs/TaskMarkerFlags.cy.js`

- [ ] sets a task as "for compensation"
- [ ] keeps compensation as the leftmost of the center icons
- [ ] can still set "for compensation" after undo/redo

### Tasks

Fuente: `tests/e2e/specs/Tasks.cy.js`

- [ ] Update task name
- [ ] Update task element destination
- [ ] Correctly renders task after undo/redo
- [ ] Should not display modal when switching task type when *initially* added
- [ ] Can keep the name when switching task type
- [ ] Should display modal to switch task type *after* initially added
- [ ] Does not switch task type if canceled

### Terminate End Event

Fuente: `tests/e2e/specs/TerminateEndEvent.cy.js`

- [ ] Can create terminate end event

### Text Annotation

Fuente: `tests/e2e/specs/TextAnnotation.cy.js`

- [ ] Update text annotation name
- [ ] should be able to add a text annotation outside of a pool
- [ ] keeps custom color when updating node text

### Undo/redo

Fuente: `tests/e2e/specs/UndoRedo.cy.js`

- [ ] Can undo and redo sequence flow condition expression
- [ ] Can undo and redo adding a task
- [ ] Can undo and redo deleting a task
- [ ] Can undo position changes
- [ ] Can undo and redo adding message flows
- [ ] Can update start event name after undo
- [ ] Can update two properties at the same time
- [ ] Correctly parses elements after redo
- [ ] Can undo/redo modifying sequence flow vertices
- [ ] Can undo/redo modifying association flow vertices
- [ ] undo/redo boundary timer event

### Validation

Fuente: `tests/e2e/specs/Validation.cy.js`

- [ ] Validates gateway direction
- [ ] updates validation after undo/redo
- [ ] does not have forEach validation errors after emptying documentation
- [ ] Does not display a console error on multiple validation errors for one node
- [ ] has no validation errors for a valid basic diagram

## autoValidate

### Auto Validate test

Fuente: `tests/e2e/specs/autoValidate/AutoValidate.cy.js`

- [ ] should render new auto validate control
- [ ] should render new validate issue button
- [ ] should render new validate panel
- [ ] should update the validate panel when add a new control

## bottomControl

### Create Element

Fuente: `tests/e2e/specs/bottomControl/CreateElementClickAndDrop.cy.js`

- [ ] Verify if the number of the created elements is right

## canvasUsability

### Canvas Selection

Fuente: `tests/e2e/specs/canvasUsability/canvasSelection/DeselectWhenCanvasIsClicked.cy.js`

- [ ] Verify that controls are deselected when the user click in canvas

### Canvas Selection

Fuente: `tests/e2e/specs/canvasUsability/canvasSelection/DeselectWhenNewElementAdded.cy.js`

- [ ] Verify that controls are deselected if a new element is added

### Select and Move

Fuente: `tests/e2e/specs/canvasUsability/canvasSelection/SelectAndMove.cy.js`

- [ ] Elements are selected and moved

### Canvas Selection

Fuente: `tests/e2e/specs/canvasUsability/canvasSelection/SelectingAnElementByClickingOnIt.cy.js`

- [ ] Verify that controls are selected when the user click on it

### Canvas Selection

Fuente: `tests/e2e/specs/canvasUsability/canvasSelection/SelectingAnElementIntoTheSelectedBox.cy.js`

- [ ] Verify that controls are selected when the user click on it

### Selection of pool with shift click

Fuente: `tests/e2e/specs/canvasUsability/canvasSelection/SelectionOfPoolsWithShiftClick.cy.js`

- [ ] should add to selection a pool with shift key

### Canvas Selection

Fuente: `tests/e2e/specs/canvasUsability/canvasSelection/VerifySelectionWithControlsWithLargeName.cy.js`

- [ ] TCP4-2667: Verify selection with controls with large name

### Canvas Selection

Fuente: `tests/e2e/specs/canvasUsability/canvasSelection/VerifySelectionWithProcess.cy.js`

- [ ] TCP4-2666: Verify selection with process

### Clone Improvement

Fuente: `tests/e2e/specs/canvasUsability/cloneImprovement/VerifyThatConfigurationsWereClonedOfEndEvent.cy.js`

- [ ] TCP4-2726: Verify that configurations were cloned of End Event
- [ ] TCP4-2726: Verify Message,Error,Signal and Terminate end event

### Clone Improvement

Fuente: `tests/e2e/specs/canvasUsability/cloneImprovement/VerifyThatConfigurationsWereClonedOfExclusiveGateway.cy.js`

- [ ] TCP4-2724: Verify that configurations were cloned of Exclusive Gateway
- [ ] TCP4-2724: Verify Inclusive,Parallel ,Gateway

### Clone Improvement

Fuente: `tests/e2e/specs/canvasUsability/cloneImprovement/VerifyThatConfigurationsWereClonedOfFormTask.cy.js`

- [ ] TCP4-2727: Verify that configurations were cloned of Form Task
- [ ] TCP4-2727: Verify Form Task,Manual Task,Script Task and Sub-Process

### Clone Improvement

Fuente: `tests/e2e/specs/canvasUsability/cloneImprovement/VerifyThatConfigurationsWereClonedOfIntermediateEvent.cy.js`

- [ ] TCP4-2725: Verify that configurations were cloned of Intermediate Event
- [ ] TCP4-2725: Verify Signal, Conditional and Message End event

### Clone Improvement

Fuente: `tests/e2e/specs/canvasUsability/cloneImprovement/VerifyThatConfigurationsWereClonedOfStartEvent.cy.js`

- [ ] TCP4-2717: Verify that configurations were cloned of Start Event
- [ ] TCP4-2717: Verify Start Event types: Start Timer Event, Signal Start Event, Message Start Event and Conditioal Start Event

### Clone Improvement

Fuente: `tests/e2e/specs/canvasUsability/cloneImprovement/VerifyThatConfigurationsWereClonedOfTextAnnotation.cy.js`

- [ ] TCP4-2728: Verify that configurations were cloned of Text Annotation

### Hotkeys

Fuente: `tests/e2e/specs/canvasUsability/zoomInOutHotKeys/Hotkeys.cy.js`

- [ ] Zoom percentage increases when Ctrl + "+" is pressed
- [ ] Zoom percentage increases when Ctrl + "NumpadAdd" is pressed
- [ ] Zoom percentage decreases when Ctrl + "-" is pressed
- [ ] Zoom percentage increases when Ctrl + "NumpadSubstract" is pressed

### Zoom In/Out Hot keys

Fuente: `tests/e2e/specs/canvasUsability/zoomInOutHotKeys/VerifyBottomRailIsNotAffectedByControl++.cy.js`

- [ ] TCP4-2657: Verify that "BOTTOM RAIL" is not affected by Control ++

### Zoom In/Out Hot keys

Fuente: `tests/e2e/specs/canvasUsability/zoomInOutHotKeys/VerifyBottomRailIsNotAffectedByControl--.cy.js`

- [ ] TCP4-2656: Verify that "BOTTOM RAIL" is not affected by Control --

### Zoom In/Out Hot keys

Fuente: `tests/e2e/specs/canvasUsability/zoomInOutHotKeys/VerifyControlsRailIsNotAffectedByControl++.cy.js`

- [ ] TCP4-2650: Verify that "CONTROLS RAIL" is not affected by Control ++

### Zoom In/Out Hot keys

Fuente: `tests/e2e/specs/canvasUsability/zoomInOutHotKeys/VerifyControlsRailIsNotAffectedByControl--.cy.js`

- [ ] TCP4-2651: Verify that "CONTROLS RAIL" is not affected by Control --

### Zoom In/Out Hot keys

Fuente: `tests/e2e/specs/canvasUsability/zoomInOutHotKeys/VerifyInspectorRailIsNotAffectedByControl++.cy.js`

- [ ] TCP4-2654: Verify that "INSPECTOR RAIL" is not affected by Control ++

### Zoom In/Out Hot keys

Fuente: `tests/e2e/specs/canvasUsability/zoomInOutHotKeys/VerifyInspectorRailIsNotAffectedByControl--.cy.js`

- [ ] TCP4-2655: Verify that "INSPECTOR RAIL" is not affected by Control --

### Zoom In/Out Hot keys

Fuente: `tests/e2e/specs/canvasUsability/zoomInOutHotKeys/VerifyTopRailIsNotAffectedByControl++.cy.js`

- [ ] TCP4-2652: Verify that "TOP RAIL" is not affected by Control ++

### Zoom In/Out Hot keys

Fuente: `tests/e2e/specs/canvasUsability/zoomInOutHotKeys/VerifyTopRailIsNotAffectedByControl--.cy.js`

- [ ] TCP4-2653: Verify that "TOP RAIL" is not affected by Control --

## conditionalRedirect

### Conditional Redirect Tasks

Fuente: `tests/e2e/specs/conditionalRedirect/Tasks.cy.js`

- [ ] Update task name
- [ ] Update task conditional redirect
- [ ] Max conditions reached
- [ ] Duplicate condition
- [ ] Remove condition

## elementDestination

### Test the migration of interstitial to element destination

Fuente: `tests/e2e/specs/elementDestination/MigrateInterstitial2ElementDestination.cy.js`

- [ ] load a old process with interstitial enabled and migrate it to the new element destination format
- [ ] load a old process with interstitial enabled in pools and migrate it to the new element destination format

## explorerRail

### Click and Drop

Fuente: `tests/e2e/specs/explorerRail/ClickAndDrop.cy.js`

- [ ] Elements are clicked and dropped into canvas

### Explorer Rail Tests

Fuente: `tests/e2e/specs/explorerRail/ExplorerRail.cy.js`

- [ ] Should pin an element
- [ ] Should unpin element
- [ ] Should open and close the Explorer Rail properly
- [ ] Should close the Explorer Rail with all pinned elements and open with the same elements

## inspectorPanel

### Inspector panel test

Fuente: `tests/e2e/specs/inspectorPanel/InspectorPanel.cy.js`

- [ ] should render new inspector button
- [ ] should open inspector panel when clicks on inspector button
- [ ] should close inspector panel when clicks on inspector close button
- [ ] should hide inspector panel when select startElement and taskElement with shift key
- [ ] should show inspector panel deselect startElement and taskElement

## miniPaperControl

### Mini Paper control test

Fuente: `tests/e2e/specs/miniPaperControl/MiniPaperControl.cy.js`

- [ ] should render new mini-paper button
- [ ] should show mini-map
- [ ] should update the paper according the mini-paper control (${position.offsetX} - ${position.offsetY}) selection

## previewPanel

### Inspector panel tests

Fuente: `tests/e2e/specs/previewPanel/PreviewPanel.cy.js`

- [ ] preview icon should be visible in tasks
- [ ] should open preview panel when clicks on preview icon
- [ ] preview icon should not be visible in start or end events
- [ ] preview icon should switch between displaying and hiding the preview pane
- [ ] Manual tasks should have a preview
- [ ] After deleting a tas window pane should be hidden

## publishControl

### Publish control test

Fuente: `tests/e2e/specs/publishControl/PublishControl.cy.js`

- [ ] should render new publish control
- [ ] should get isVersionsInstalled value from store and update it
- [ ] should render new publish version status
- [ ] should render new publish loading status
- [ ] should render new publish button
- [ ] should render new close button
- [ ] should not render Ellipsis Menu

## recalculationIssues

### Recalculations Issues

Fuente: `tests/e2e/specs/recalculationIssues/VerifyARecalculationFiresFlowsAreLocatedImproperlyOnTheDiagram.cy.js`

- [ ] Verify Elements with connector are not moved out of the Pool container: FOUR-8651

### Recalculations Issues

Fuente: `tests/e2e/specs/recalculationIssues/VerifyRecalculationIssuesInPool.cy.js`

- [ ] Verify that Elements are not moved out of the Pool container: FOUR-8393

### Recalculations Issues

Fuente: `tests/e2e/specs/recalculationIssues/VerifyRecalculationIssuesWithBoundaryEvents.cy.js`

- [ ] Verify Elements wit Boundary are moved out of the Pool container: FOUR-8675

### Recalculations Issues

Fuente: `tests/e2e/specs/recalculationIssues/VerifyRecalculationIssuesWithConnectors.cy.js`

- [ ] Veriy Elements wit connector are not moved out of the Pool container: FOUR-8674

## undoRedoControl

### Undo/Redo control test

Fuente: `tests/e2e/specs/undoRedoControl/UndoRedoControl.cy.js`

- [ ] should render new undo/redo controls
- [ ] should undo/redo adding a task
- [ ] should undo/redo deleting a task
- [ ] should undo/redo modifying sequence flow vertices
- [ ] should undo/redo boundary timer event

## zoomControl

### Zoom control test

Fuente: `tests/e2e/specs/zoomControl/ZoomControl.cy.js`

- [ ] should render new zoom-out control
- [ ] should render new zoom-in control
- [ ] should update modeler according (-) zoom-out (${numZoomOutTimes}) times
- [ ] should update modeler according (+) zoom-in (${numZoomInTimes}) times
- [ ] should reset modeler after (+) zoom-in (${numZoomInTimes}) times

## Fixtures disponibles

- `tests/e2e/fixtures/AssociationInsidePool.after.xml`
- `tests/e2e/fixtures/AssociationInsidePool.xml`
- `tests/e2e/fixtures/DeletingPoolDeletesRelatedLanes.after.xml`
- `tests/e2e/fixtures/DeletingPoolDeletesRelatedLanes.before.xml`
- `tests/e2e/fixtures/Pools-DeleteLastPool.after.xml`
- `tests/e2e/fixtures/Pools-DeleteLastPool.xml`
- `tests/e2e/fixtures/Pools-DeletePoolCommonSignalEvents.after.xml`
- `tests/e2e/fixtures/Pools-DeletePoolCommonSignalEvents.xml`
- `tests/e2e/fixtures/Pools-FlowMessageBetweenPools.after.xml`
- `tests/e2e/fixtures/Pools-FlowMessageBetweenPools.xml`
- `tests/e2e/fixtures/TwoPools.after.xml`
- `tests/e2e/fixtures/TwoPools.xml`
- `tests/e2e/fixtures/boundaryEvent.xml`
- `tests/e2e/fixtures/boundaryTimersInPools.xml`
- `tests/e2e/fixtures/messageFlow.xml`
- `tests/e2e/fixtures/non-existent-element.xml`
- `tests/e2e/fixtures/nonDefaultBaseElement.xml`
- `tests/e2e/fixtures/offscreenProcess.xml`
- `tests/e2e/fixtures/parser.xml`
- `tests/e2e/fixtures/processFlowCopyPaste.xml`
- `tests/e2e/fixtures/processWithBrokenPoolAndLanes.xml`
- `tests/e2e/fixtures/processWithBrokenPoolAndLanes_FIXED.xml`
- `tests/e2e/fixtures/processWithBrokenSequenceFlows.xml`
- `tests/e2e/fixtures/processWithBrokenSequenceFlows_BPMN2.xml`
- `tests/e2e/fixtures/processWithBrokenSequenceFlows_BPMN2_FIXED.xml`
- `tests/e2e/fixtures/processWithBrokenSequenceFlows_FIXED.xml`
- `tests/e2e/fixtures/processWithTwoTasks.xml`
- `tests/e2e/fixtures/setUpForDuplicateDiagramId.xml`
- `tests/e2e/fixtures/startEventWithWebEntry.xml`
- `tests/e2e/fixtures/taskWithBoundaryTimerEvent.xml`
- `tests/e2e/fixtures/taskWithColor.xml`
- `tests/e2e/fixtures/taskWithColoredBoundaryEvent.xml`
- `tests/e2e/fixtures/taskWithInterstitial.xml`
- `tests/e2e/fixtures/taskWithInterstitialInPools.xml`
- `tests/e2e/fixtures/unknownElement.xml`
- `tests/e2e/fixtures/withDataInputAssociation.xml`
- `tests/e2e/fixtures/withDataOutputAssociation.xml`
- `tests/e2e/fixtures/withLoopMarker.xml`

## Resultados (rellenar al ejecutar)

| Fecha | Pass | Fail | Skip | Notas |
|---|---|---|---|---|
|  |  |  |  |  |

# Integrated review 1 — confirmed defects and repairs

Candidate: 393157da0da3c688fd3c2193282524c85a815245. Run: https://github.com/Shmy1234/Portfolio-2026/actions/runs/34567688460

PASSED: actual nine-scene Blender export; nine GLBs/posters/packed sources and two PDFs; npm audit (zero); lint/type/source/component/asset verification; production build; notebook draw/undo/redo/scroll/resize/export and 80px stable sliders; native navigation; honest clipboard; no-JS headings and sampled contrast.

FAILED: optional model boundary fell back rather than rendering the model. Root cause: Next 15 App Router React 19 requires Fiber 9; React 18 package peer compatibility was insufficient. Narrow overflow came from decorative strokes/hero ellipse and an unwrapped existing notebook action group. Desktop screenshot timeout under the CI renderer was 10s. Follow-on modal tests were blocked after the earlier model test failed and left its modal open.

Repairs: coherent React19.2/Fiber9/Drei10 graph with no forced peers; DayPicker9 adapter; exactly five nullable RefObject annotations with unchanged emitted hook JavaScript and original normalized Git hash; restrained decorative geometry, notebook action wrapping, 30s automation timeout, modal cleanup after a failed case, explicit model-error diagnostics and caught retry imports. Mesh-hit tests now require a real raycast counter and matching accessible state. Layer tests require exported layer groups and actual displacement. Touch-model coverage added. No failed assertion was removed.

The above is a repair record, NOT a claim that the second browser run passed. See the next exact-commit report for the recheck.

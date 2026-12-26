import { CustomEditor, type ExtensionAPI } from "@earendil-works/pi-coding-agent";
import type { TuiMouseEvent, TuiMouseEventResult } from "@earendil-works/pi-tui";

interface EditorInternals {
	moveCursor?: (deltaLine: number, deltaCol: number) => void;
}

function withWheelScroll(editor: CustomEditor): CustomEditor {
	const originalHandleMouse = editor.handleMouse.bind(editor);

	editor.handleMouse = (event: TuiMouseEvent): TuiMouseEventResult | undefined => {
		if (event.type !== "wheel") return originalHandleMouse(event);

		// SAFETY: CustomEditor extends Editor, whose private moveCursor method exists on the instance at runtime.
		const internals = editor as unknown as EditorInternals;
		const moveCursor = internals.moveCursor;
		if (typeof moveCursor !== "function") return originalHandleMouse(event);

		const delta = event.wheelDelta ?? 0;
		let direction = 0;
		if (delta > 0) direction = 1;
		else if (delta < 0) direction = -1;
		const steps = Math.min(200, Math.round(Math.abs(delta)));
		let moved = false;

		for (let i = 0; i < steps && direction !== 0; i++) {
			const before = editor.getCursor();
			moveCursor.call(editor, direction, 0);
			const after = editor.getCursor();
			if (before.line === after.line && before.col === after.col) break;
			moved = true;
		}

		return { handled: true, render: moved };
	};

	return editor;
}

export default function (pi: ExtensionAPI) {
	pi.on("session_start", (_event, ctx) => {
		const previous = ctx.ui.getEditorComponent();
		ctx.ui.setEditorComponent((tui, theme, keybindings) => {
			const editor = previous?.(tui, theme, keybindings) ?? new CustomEditor(tui, theme, keybindings);
			return withWheelScroll(editor);
		});
	});
}

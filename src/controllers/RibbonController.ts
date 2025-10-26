
import { EditorService } from '../services/EditorService';

export class RibbonController {
    private editorService: EditorService;
    private onUpdate: () => void;

    constructor(editorService: EditorService, onUpdate: () => void) {
        this.editorService = editorService;
        this.onUpdate = onUpdate;
    }

    public initializeButtons(): void {
        this.attachButtonEvent('btn-bold', () => this.insertBold());
        this.attachButtonEvent('btn-italic', () => this.insertItalic());
        this.attachButtonEvent('btn-heading', () => this.insertHeading());
        this.attachButtonEvent('btn-link', () => this.insertLink());
        this.attachButtonEvent('btn-image', () => this.insertImage());
        this.attachButtonEvent('btn-code', () => this.insertCode());
        this.attachButtonEvent('btn-list', () => this.insertList());
        this.attachButtonEvent('btn-numbered', () => this.insertNumberedList());
        this.attachButtonEvent('btn-quote', () => this.insertQuote());
    }

    private attachButtonEvent(id: string, handler: () => void): void {
        const button = document.getElementById(id);
        if (button) {
            button.addEventListener('click', () => {
                handler();
                this.onUpdate();
            });
        }
    }

    private insertBold(): void {
        this.editorService.insertText('**', '**');
    }

    private insertItalic(): void {
        this.editorService.insertText('*', '*');
    }

    private insertHeading(): void {
        this.editorService.insertText('# ');
    }

    private insertLink(): void {
        this.editorService.insertText('[', '](url)');
    }

    private insertImage(): void {
        this.editorService.insertText('![alt text](', ')');
    }

    private insertCode(): void {
        this.editorService.insertText('`', '`');
    }

    private insertList(): void {
        this.editorService.insertText('- ');
    }

    private insertNumberedList(): void {
        this.editorService.insertText('1. ');
    }

    private insertQuote(): void {
        this.editorService.insertText('> ');
    }
}
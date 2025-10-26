import { EditorService } from './services/EditorService.ts';
import { RibbonController } from './controllers/RibbonController';
import { ActionController } from './controllers/ActionController';
import { PreviewController } from './controllers/PreviewController';

class MarkdownEditor {
    private editorService: EditorService;
    private ribbonController: RibbonController;
    private actionController: ActionController;
    private previewController: PreviewController;
    private editorElement: HTMLTextAreaElement;

    constructor() {
        this.editorElement = document.getElementById('editor') as HTMLTextAreaElement;
        const previewElement = document.getElementById('preview') as HTMLDivElement;

        this.editorService = new EditorService(this.editorElement);
        this.previewController = new PreviewController(previewElement);
        this.ribbonController = new RibbonController(
            this.editorService, 
            () => this.updatePreview()
        );
        this.actionController = new ActionController(this.editorService);

        this.initialize();
    }

    private initialize(): void {
        this.ribbonController.initializeButtons();
        this.actionController.initializeButtons();
        this.editorElement.addEventListener('input', () => this.updatePreview());
        this.editorService.setupDragAndDrop(() => this.updatePreview());
        this.updatePreview();
    }

    private updatePreview(): void {
        const markdown = this.editorService.getValue();
        this.previewController.updatePreview(markdown);
    }
}

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new MarkdownEditor();
});
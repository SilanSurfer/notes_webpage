export class EditorService {
    private editor: HTMLTextAreaElement;

    constructor(editor: HTMLTextAreaElement) {
        this.editor = editor;
    }

    public insertText(before: string, after: string = ''): void {
        const start = this.editor.selectionStart;
        const end = this.editor.selectionEnd;
        const text = this.editor.value;
        const selectedText = text.substring(start, end);
        
        const newText = text.substring(0, start) + before + selectedText + after + text.substring(end);
        this.editor.value = newText;
        
        this.editor.focus();
        this.editor.selectionStart = start + before.length;
        this.editor.selectionEnd = end + before.length;
    }

    public getValue(): string {
        return this.editor.value;
    }

    public insertImageAtCursor(imageName: string, base64Data: string): void {
        const imageMarkdown = `![${imageName}](${base64Data})\n`;
        const start = this.editor.selectionStart;
        const text = this.editor.value;
        
        const newText = text.substring(0, start) + imageMarkdown + text.substring(start);
        this.editor.value = newText;
        this.editor.selectionStart = this.editor.selectionEnd = start + imageMarkdown.length;
        this.editor.focus();
    }
    
    public setupDragAndDrop(onUpdate: () => void): void {
        this.editor.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.editor.style.backgroundColor = '#e3f2fd';
        });
    
        this.editor.addEventListener('dragleave', (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.editor.style.backgroundColor = '';
        });
    
        this.editor.addEventListener('drop', async (e) => {
            e.preventDefault();
            e.stopPropagation();
            this.editor.style.backgroundColor = '';
    
            const files = e.dataTransfer?.files;
            if (!files || files.length === 0) return;
    
            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                if (file.type.startsWith('image/')) {
                    await this.handleImageFile(file, onUpdate);
                }
            }
        });
    }
    
    private async handleImageFile(file: File, onUpdate: () => void): Promise<void> {
        const reader = new FileReader();
        
        reader.onload = (event) => {
            const base64Data = event.target?.result as string;
            this.insertImageAtCursor(file.name, base64Data);
            onUpdate();
        };
        
        reader.readAsDataURL(file);
    }
}
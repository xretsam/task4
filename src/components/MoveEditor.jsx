import { Dices, GripVertical } from 'lucide-react'

import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

export default function MoveEditor({ move, index, onRename, onRegenerate }) {
    const {
        attributes,
        listeners,
        setNodeRef,
        setActivatorNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: move.id })

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.6 : 1,
    }

    return (
        <div
            ref={setNodeRef}
            style={style}
            className="move-editor"
        >
            <button
                type="button"
                ref={setActivatorNodeRef}
                {...attributes}
                {...listeners}
                aria-label={`Reorder move ${index + 1}`}
                className="touch-none cursor-grab text-slate-500 hover:text-slate-900 active:cursor-grabbing"
            >
                <GripVertical size={20} />
            </button>

            <span
                className="w-6 shrink-0 text-center font-mono text-sm text-slate-600"
            >
                {index + 1}
            </span>

            <input
                type="text"
                value={move.name}
                onChange={(event) => onRename(move.id, event.target.value)}
                aria-label={`Move ${index + 1}`}
                placeholder="Move name"
                className="move-input"
            />

            <button
                type="button"
                onClick={() => onRegenerate(move.id)}
                aria-label="Generate another name"
                title="Generate another name"
                className="icon-button"
            >
                <Dices size={20} />
            </button>
        </div>
    )
}

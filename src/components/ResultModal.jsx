import { useImperativeHandle, useRef } from "react"

export default function ResultModal({ref, timeRemaining, targetTime, onReset}) {
    const dialog = useRef()
    const isLost = timeRemaining <= 0
    const formattedTimeRemaining = (timeRemaining/1000).toFixed(2)

    useImperativeHandle(ref, () => ({
        open: () => {
            dialog.current.showModal()
        }
    }))

    return <dialog className="result-modal" ref={dialog}>
        {isLost && <h2>You lost !</h2>}
        <p>The target time was <strong>{targetTime} seconds</strong>.</p>
        <p>You stop the timer with <strong>{formattedTimeRemaining} seconds left</strong>.</p>
        <form method="dialog" onSubmit={onReset}>
            <button>Close</button>
        </form>
    </dialog>
}
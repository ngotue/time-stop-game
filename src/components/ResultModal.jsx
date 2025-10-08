import { useImperativeHandle, useRef } from "react"
import { createPortal } from "react-dom"

export default function ResultModal({ref, timeRemaining, targetTime, onReset}) {
    const dialog = useRef()
    const isLost = timeRemaining <= 0
    const formattedTimeRemaining = (timeRemaining/1000).toFixed(2)
    const score = Math.round((1 - (timeRemaining/(targetTime*1000)))*100)

    useImperativeHandle(ref, () => ({
        open: () => {
            dialog.current.showModal()
        }
    }))

    return createPortal(<dialog className="result-modal" ref={dialog} onClose={onReset}>
        {isLost && <h2>You lost !</h2>}
        {!isLost && <h2>Your score : {score} !</h2>}
        <p>The target time was <strong>{targetTime} seconds</strong>.</p>
        <p>You stop the timer with <strong>{formattedTimeRemaining} seconds left</strong>.</p>
        <form method="dialog" onSubmit={onReset}>
            <button>Close</button>
        </form>
    </dialog>, document.getElementById('modal'))
}
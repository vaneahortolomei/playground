import {useState, useEffect} from 'react'

export const Sun = () => {
    const [checked, setChecked] = useState(false)

    const toggle = () => setChecked((prev) => !prev)


    useEffect(() => {
        document.body.classList.toggle('night', checked)
    }, [checked])

    return (
        <div className="sky">
            <span className={`sun ${checked ? 'night' : ''}`} onClick={toggle}></span>
            <span className={`moon ${checked ? 'night' : ''}`} onClick={toggle}></span>
            {checked && <span className="shooting-star"></span>}
        </div>
    )
}
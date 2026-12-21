export function textHelper(text : string){

    return text.charAt(0).toLocaleUpperCase() + text.substring(1).toLocaleLowerCase();
}

// Backend Duration -> "HH:mm" for the TimePicker
export function durationToTime(d: string | number): string {
    let totalMinutes = 0

    if (typeof d === "number") {
        totalMinutes = Math.floor(d / 60)
    } else {
        const m = d.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:\.\d+)?)S)?$/)
        if (!m) throw new Error(`Invalid duration: ${d}`)
        totalMinutes = Number(m[1] ?? 0) * 60 + Number(m[2] ?? 0)
    }

    const h = String(Math.floor(totalMinutes / 60)).padStart(2, "0")
    const min = String(totalMinutes % 60).padStart(2, "0")
    return `${h}:${min}`
}

// "HH:mm" from the TimePicker -> ISO-8601 Duration for the backend
export function timeToDuration(time: string): string {
    const [h, m] = time.split(":").map(Number)
    if (h === 0 && m === 0) return "PT0S"
    return `PT${h ? `${h}H` : ""}${m ? `${m}M` : ""}`
}
let direccion = ""
let distanciaMin = 0
let distancia3 = 0
let distancia2 = 0
let distancia1 = 0
basic.showIcon(IconNames.Heart)
// Identificar de dónde viene el obstáculo
basic.forever(function () {
    // Sensor 1 (frontal)
    distancia1 = sonar.ping(
    DigitalPin.P1,
    DigitalPin.P2,
    PingUnit.Centimeters
    )
    // Sensor 2 (izquierdo)
    distancia2 = sonar.ping(
    DigitalPin.P13,
    DigitalPin.P14,
    PingUnit.Centimeters
    )
    // Sensor 3 (derecho)
    distancia3 = sonar.ping(
    DigitalPin.P15,
    DigitalPin.P16,
    PingUnit.Centimeters
    )
    // Determinar la distancia más cercana
    distanciaMin = Math.min(distancia1, Math.min(distancia2, distancia3))
    if (distanciaMin == distancia1) {
        direccion = "frente"
    } else if (distanciaMin == distancia2) {
        direccion = "izquierda"
    } else {
        direccion = "derecha"
    }
    // Todo libre (>140 cm)
    // Obstáculo medio (100 cm)
    // Obstáculo muy cerca (<50 cm)
    if (distanciaMin > 140) {
        // Apaga vibración
        pins.digitalWritePin(DigitalPin.P0, 0)
        music.stopAllSounds()
        basic.clearScreen()
    } else if (distanciaMin <= 100 && distanciaMin > 0) {
        // Vibra corto
        pins.digitalWritePin(DigitalPin.P0, 1)
        // Pitido corto
        music.playTone(330, music.beat(BeatFraction.Eighth))
        if (direccion == "frente") {
            basic.showArrow(ArrowNames.North)
        } else if (direccion == "izquierda") {
            basic.showArrow(ArrowNames.West)
        } else {
            basic.showArrow(ArrowNames.East)
        }
        basic.pause(200)
        pins.digitalWritePin(DigitalPin.P0, 0)
        basic.clearScreen()
        basic.pause(200)
    } else if (distanciaMin <= 50 && distanciaMin > 0) {
        // Vibra constante
        pins.digitalWritePin(DigitalPin.P0, 1)
        // Sonido continuo
        music.playTone(440, music.beat(BeatFraction.Whole))
        if (direccion == "frente") {
            basic.showArrow(ArrowNames.North)
        } else if (direccion == "izquierda") {
            basic.showArrow(ArrowNames.West)
        } else {
            basic.showArrow(ArrowNames.East)
        }
    }
    basic.pause(100)
})

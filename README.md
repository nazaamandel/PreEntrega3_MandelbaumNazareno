# Programming Workshop Registration Simulator

## Descripción del proyecto

Este proyecto consiste en un simulador de inscripción para un taller de programación, desarrollado con JavaScript.

El sistema permite registrar hasta cinco participantes, siempre que cumplan con la edad mínima requerida de 18 años. Los datos se solicitan mediante `prompt()` y los resultados se muestran a través de la consola y ventanas de alerta.

## Idioma del proyecto

Se decidió traducir el proyecto completo al inglés, incluyendo los nombres de las variables y funciones, los mensajes que recibe el usuario y los comentarios del código.

El motivo de esta decisión es mantener uniformidad en el desarrollo, familiarizarse con el vocabulario técnico utilizado habitualmente en programación y facilitar la lectura del código en un contexto de desarrollo internacional.

## Implementación de funciones

Para cumplir con los objetivos de la Pre-Entrega 3, se incorporaron las siguientes funciones:

- **ValidateName(name):** función declarada que recibe el nombre del participante como parámetro y verifica que contenga solamente letras y espacios. También contempla la opción de finalizar el proceso ingresando `0`.

- **ValidateAge(age, participantName):** función declarada que recibe la edad y el nombre del participante. Comprueba si cumple con la edad mínima requerida y, en caso afirmativo, incrementa el contador de inscripciones.

- **seatsLeft(seats):** función flecha que recibe como parámetro la cantidad de lugares ocupados y retorna la cantidad de lugares disponibles mediante el cálculo `MaxSeats - seats`.

## Conceptos aplicados

Durante el desarrollo se implementaron los siguientes conceptos de JavaScript:

- Declaración e invocación de funciones.
- Uso de parámetros y argumentos.
- Uso de `return` para obtener y utilizar resultados.
- Implementación de funciones flecha.
- Validaciones mediante estructuras condicionales (`if / else`).
- Ciclos de iteración (`do...while`) para repetir el proceso de inscripción.
- Solicitud de información mediante `prompt()`.
- Visualización de resultados mediante la consola y alertas.

## Objetivo

El objetivo del simulador es aplicar los conceptos aprendidos en el módulo de Funciones, organizando el código en funciones reutilizables y mejorando la modularidad y legibilidad del programa.

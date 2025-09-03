"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Heart, BookOpen, Trophy, RotateCcw } from "lucide-react"

interface Question {
  id: number
  sentence: string
  hasAccent: boolean
  explanation: string
}

const questions: Question[] = [
  {
    id: 1,
    sentence: "Vou à escola todos os dias.",
    hasAccent: true,
    explanation: "Usa-se crase antes de palavras femininas quando há fusão da preposição 'a' com o artigo 'a'.",
  },
  {
    id: 2,
    sentence: "Ele se refere a pessoas importantes.",
    hasAccent: false,
    explanation: "Não há crase antes de palavras no plural quando o 'a' está no singular.",
  },
  {
    id: 3,
    sentence: "Chegamos à conclusão esperada.",
    hasAccent: true,
    explanation: "Há crase na locução 'à conclusão' (preposição + artigo feminino).",
  },
  {
    id: 4,
    sentence: "Vamos a pé até lá.",
    hasAccent: false,
    explanation: "Não há crase em locuções adverbiais masculinas como 'a pé'.",
  },
  {
    id: 5,
    sentence: "Refiro-me àquela situação.",
    hasAccent: true,
    explanation: "Há crase em 'àquela' (contração de 'a' + 'aquela').",
  },
  {
    id: 6,
    sentence: "Ele falou a ela ontem.",
    hasAccent: false,
    explanation: "Não há crase antes de pronomes pessoais como 'ela'.",
  },
  {
    id: 7,
    sentence: "Vou à França nas férias.",
    hasAccent: true,
    explanation: "Há crase antes de nomes de lugares femininos que admitem artigo.",
  },
  {
    id: 8,
    sentence: "Chegou a casa muito tarde.",
    hasAccent: false,
    explanation: "Não há crase quando 'casa' significa 'lar' sem especificação.",
  },
  {
    id: 9,
    sentence: "Às vezes ele chega cedo.",
    hasAccent: true,
    explanation: "Há crase na locução adverbial feminina 'às vezes'.",
  },
  {
    id: 10,
    sentence: "Entregue isso a qualquer pessoa.",
    hasAccent: false,
    explanation: "Não há crase antes de pronomes indefinidos como 'qualquer'.",
  },
]

export default function CraseGame() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [errors, setErrors] = useState(0)
  const [gameState, setGameState] = useState<"playing" | "feedback" | "finished">("playing")
  const [showExplanation, setShowExplanation] = useState(false)
  const [lastAnswer, setLastAnswer] = useState<boolean | null>(null)
  const [foxPosition, setFoxPosition] = useState(0)

  const handleAnswer = (userAnswer: boolean) => {
    const correct = userAnswer === questions[currentQuestion].hasAccent
    setLastAnswer(correct)

    if (correct) {
      setScore(score + 1)
      setFoxPosition((prev) => prev + 10)
    } else {
      setErrors(errors + 1)
    }

    setGameState("feedback")
    setShowExplanation(!correct)
  }

  const nextQuestion = () => {
    if (currentQuestion + 1 >= questions.length) {
      setGameState("finished")
    } else {
      setCurrentQuestion(currentQuestion + 1)
      setGameState("playing")
      setShowExplanation(false)
      setLastAnswer(null)
    }
  }

  const resetGame = () => {
    setCurrentQuestion(0)
    setScore(0)
    setErrors(0)
    setGameState("playing")
    setShowExplanation(false)
    setLastAnswer(null)
    setFoxPosition(0)
  }

  const FoxCharacter = ({ emotion }: { emotion: "neutral" | "happy" | "sad" | "victory" }) => {
    const expressions = {
      neutral: "🦊",
      happy: "😊🦊",
      sad: "😔🦊",
      victory: "🎉🦊⭐",
    }

    return <div className="text-6xl animate-bounce">{expressions[emotion]}</div>
  }

  if (gameState === "finished") {
    const perfectScore = score === questions.length

    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <div className="flex justify-center mb-4">
              <FoxCharacter emotion={perfectScore ? "victory" : "sad"} />
            </div>
            <CardTitle className="text-2xl text-primary">{perfectScore ? "🎉 Parabéns! 🎉" : "😔 Que pena!"}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-center">
              <Star className={`w-16 h-16 ${perfectScore ? "text-yellow-500 animate-pulse" : "text-gray-400"}`} />
            </div>
            <p className="text-lg font-semibold">
              {perfectScore ? "A raposa conseguiu pegar a estrela!" : "A raposa não conseguiu alcançar a estrela..."}
            </p>

            {!perfectScore && (
              <p className="text-sm text-muted-foreground">
                Tente novamente para ajudar a raposa a alcançar a estrela!
              </p>
            )}

            <div className="grid grid-cols-2 gap-4 my-6">
              <div className="bg-primary/10 p-4 rounded-lg">
                <div className="text-2xl font-bold text-primary">{score}</div>
                <div className="text-sm text-muted-foreground">Acertos</div>
              </div>
              <div className="bg-destructive/10 p-4 rounded-lg">
                <div className="text-2xl font-bold text-destructive">{errors}</div>
                <div className="text-sm text-muted-foreground">Erros</div>
              </div>
            </div>

            <div className="text-sm text-muted-foreground space-y-1">
              <p>
                <strong>Feito por:</strong>
              </p>
              <p>Gabriel Dupim, João Gabriel,</p>
              <p>Silvio e Vithor Gabryel</p>
            </div>

            <Button onClick={resetGame} className="w-full">
              <RotateCcw className="w-4 h-4 mr-2" />
              Jogar Novamente
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 to-secondary/10 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <BookOpen className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold text-primary">Jogo da Crase</h1>
          </div>

          {/* Progress Bar */}
          <div className="relative w-full max-w-md mx-auto mb-4">
            <div className="h-4 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                style={{ width: `${foxPosition}%` }}
              />
            </div>
            <div
              className="absolute top-0 transition-all duration-500 transform -translate-x-1/2"
              style={{ left: `${foxPosition}%` }}
            >
              <div className="relative -top-2">
                <FoxCharacter emotion={gameState === "feedback" ? (lastAnswer ? "happy" : "sad") : "neutral"} />
              </div>
            </div>
            <div className="absolute -top-2 right-0">
              <Star className="w-8 h-8 text-yellow-500" />
            </div>
          </div>

          {/* Score */}
          <div className="flex justify-center gap-4 mb-6">
            <Badge variant="secondary" className="px-4 py-2">
              <Trophy className="w-4 h-4 mr-1" />
              Acertos: {score}
            </Badge>
            <Badge variant="destructive" className="px-4 py-2">
              <Heart className="w-4 h-4 mr-1" />
              Erros: {errors}
            </Badge>
          </div>
        </div>

        {/* Game Content */}
        <div className="flex justify-center">
          <Card className="w-full max-w-2xl">
            <CardHeader>
              <CardTitle className="text-center">
                Pergunta {currentQuestion + 1} de {questions.length}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <p className="text-xl mb-4 leading-relaxed">{questions[currentQuestion].sentence}</p>
                <p className="text-muted-foreground">Esta frase está correta quanto ao uso da crase?</p>
              </div>

              {gameState === "playing" && (
                <div className="flex gap-4 justify-center">
                  <Button onClick={() => handleAnswer(true)} size="lg" className="px-8">
                    ✓ Sim, tem crase
                  </Button>
                  <Button onClick={() => handleAnswer(false)} variant="outline" size="lg" className="px-8">
                    ✗ Não tem crase
                  </Button>
                </div>
              )}

              {gameState === "feedback" && (
                <div className="space-y-4">
                  <div
                    className={`text-center p-4 rounded-lg ${
                      lastAnswer ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"
                    }`}
                  >
                    <p className="font-semibold text-lg">{lastAnswer ? "🎉 Correto!" : "❌ Incorreto!"}</p>
                  </div>

                  {showExplanation && (
                    <div className="bg-muted p-4 rounded-lg">
                      <p className="text-sm leading-relaxed">
                        <strong>Explicação:</strong> {questions[currentQuestion].explanation}
                      </p>
                    </div>
                  )}

                  <div className="text-center">
                    <Button onClick={nextQuestion} size="lg">
                      {currentQuestion + 1 >= questions.length ? "Ver Resultado" : "Próxima Pergunta"}
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

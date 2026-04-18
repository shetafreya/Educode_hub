import React, { useState, useEffect } from "react";
import {
  Box, Typography, Radio, RadioGroup, FormControlLabel,
  Button, Paper, LinearProgress, Select, MenuItem,
  FormControl, InputLabel, Switch, Stack, Chip,
  Fade, CircularProgress
} from "@mui/material";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import TimerIcon from "@mui/icons-material/Timer";
import { useNavigate } from "react-router-dom";

const ALL_QUESTIONS = {
  beginner: [
    { question: "Which keyword declares a block-scoped variable?",                        options: ["var", "let", "const", "int"],                                  answer: "let"                     },
    { question: "What does '===' check?",                                                 options: ["Value only", "Type only", "Value & Type", "Neither"],          answer: "Value & Type"            },
    { question: "Output of: typeof null",                                                 options: ["null", "undefined", "object", "string"],                       answer: "object"                  },
    { question: "Which array method adds an element to the END?",                         options: ["push()", "pop()", "shift()", "unshift()"],                     answer: "push()"                  },
    { question: "How do you write a single-line comment in JS?",                          options: ["<!-- -->", "// comment", "** comment", "## comment"],         answer: "// comment"              },
    { question: "What is the output of: 2 + '3'?",                                        options: ["5", "23", "NaN", "Error"],                                     answer: "23"                      },
    { question: "Which loop always executes at least once?",                              options: ["for", "while", "do...while", "forEach"],                      answer: "do...while"              },
    { question: "What does NaN stand for?",                                               options: ["Not a Number", "Null and None", "New and Null", "None"],       answer: "Not a Number"            },
    { question: "Which symbol is used for template literals?",                            options: ["' '", `" "`, "` `", "[ ]"],                                  answer: "` `"                     },
    { question: "What is the correct way to declare a constant?",                         options: ["let x = 1", "var x = 1", "const x = 1", "static x = 1"],     answer: "const x = 1"             }
  ],
  intermediate: [
    { question: "What does the spread operator (...) do?",                                options: ["Deletes array", "Copies/expands iterable", "Sorts array", "Reverses array"], answer: "Copies/expands iterable" },
    { question: "Promise.all() resolves when:",                                           options: ["First resolves", "All resolve", "First rejects", "Never"],    answer: "All resolve"             },
    { question: "What is a closure?",                                                     options: ["A loop type", "Function accessing outer scope vars", "A DOM event", "An array method"], answer: "Function accessing outer scope vars" },
    { question: "Which array method returns a NEW transformed array?",                    options: ["forEach", "map", "find", "some"],                              answer: "map"                     },
    { question: "typeof function(){}",                                                    options: ["object", "function", "undefined", "method"],                   answer: "function"                },
    { question: "Which of these is NOT a falsy value in JS?",                             options: ["0", "''", "'false'", "null"],                                  answer: "'false'"                 },
    { question: "Event delegation works because of:",                                     options: ["Event bubbling", "Event capturing", "preventDefault", "stopPropagation"], answer: "Event bubbling" },
    { question: "const {a} = {a:1, b:2} — what is the value of a?",                     options: ["undefined", "1", "2", "{a:1}"],                                answer: "1"                       },
    { question: "An async function always returns a:",                                    options: ["Value", "Array", "Promise", "Object"],                         answer: "Promise"                 },
    { question: "Array.from('hello').length equals:",                                     options: ["1", "4", "5", "6"],                                            answer: "5"                       }
  ],
  advanced: [
    { question: "The Event Loop handles async by monitoring:",                            options: ["Call Stack + Callback Queue", "Only the DOM", "for loops", "CSS animations"], answer: "Call Stack + Callback Queue" },
    { question: "The prototype chain ends at:",                                           options: ["Object.prototype", "null", "undefined", "Function.prototype"], answer: "null"                    },
    { question: "WeakMap keys must be:",                                                  options: ["Strings", "Numbers", "Objects", "Arrays"],                     answer: "Objects"                 },
    { question: "Symbol.iterator is used for:",                                           options: ["Debugging", "Custom iteration protocol", "Type checking", "Deep cloning"], answer: "Custom iteration protocol" },
    { question: "A Generator function can:",                                              options: ["Run only once", "Pause execution with yield", "Create classes", "Bind context"], answer: "Pause execution with yield" },
    { question: "Object.freeze() prevents:",                                              options: ["Reading properties", "Mutation of properties", "Deletion only", "Cloning"], answer: "Mutation of properties"  },
    { question: "Microtasks (Promises) run _____ macrotasks (setTimeout):",              options: ["after", "before", "same time as", "independent of"],            answer: "before"                  },
    { question: "Proxy object is used for:",                                              options: ["Creating typed arrays", "Intercepting object operations", "Async handling", "Module imports"], answer: "Intercepting object operations" },
    { question: "Which pattern avoids 'callback hell'?",                                 options: ["Factory Pattern", "Observer Pattern", "Promise chaining / async-await", "Singleton"], answer: "Promise chaining / async-await" },
    { question: "tail call optimization (TCO) is beneficial for:",                       options: ["DOM updates", "Deep recursive functions", "Event binding", "CSS animations"], answer: "Deep recursive functions" }
  ]
};

const Quiz = () => {
  const navigate = useNavigate();
  const [phase,    setPhase]    = useState("setup");   // setup | quiz | result
  const [level,    setLevel]    = useState("beginner");
  const [totalQ,   setTotalQ]   = useState(10);
  const [shuffle,  setShuffle]  = useState(true);
  const [quizData, setQuizData] = useState([]);
  const [current,  setCurrent]  = useState(0);
  const [score,    setScore]    = useState(0);
  const [selected, setSelected] = useState("");
  const [feedback, setFeedback] = useState(null);   // null | "correct" | "wrong"
  const [timeLeft, setTimeLeft] = useState(0);

  const timeMinutes = Math.ceil(totalQ / 4);

  // Timer
  useEffect(() => {
    if (phase !== "quiz") return;
    if (timeLeft === 0) { finishQuiz(score); return; }
    const t = setInterval(() => setTimeLeft(s => s - 1), 1000);
    return () => clearInterval(t);
  }, [timeLeft, phase]);

  const startQuiz = () => {
    let data = [...ALL_QUESTIONS[level]];
    if (shuffle) data.sort(() => Math.random() - 0.5);
    const sliced = data.slice(0, Math.min(totalQ, data.length));
    setQuizData(sliced);
    setTimeLeft(timeMinutes * 60);
    setCurrent(0);
    setScore(0);
    setSelected("");
    setFeedback(null);
    setPhase("quiz");
  };

  const finishQuiz = (finalScore) => {
    sessionStorage.setItem(
      "quizResult",
      JSON.stringify({ score: finalScore, total: quizData.length, level })
    );
    setPhase("result");
  };

  const handleNext = () => {
    if (!selected || feedback !== null) return;

    const isCorrect = selected === quizData[current].answer;
    setFeedback(isCorrect ? "correct" : "wrong");

    setTimeout(() => {
      const newScore = isCorrect ? score + 1 : score;
      setFeedback(null);
      setSelected("");

      if (current + 1 < quizData.length) {
        setScore(newScore);
        setCurrent(c => c + 1);
      } else {
        finishQuiz(newScore);
      }
    }, 900);
  };

  const progress  = quizData.length ? ((current) / quizData.length) * 100 : 0;
  const finalPass = score >= quizData.length / 2;
  const pct       = quizData.length ? Math.round((score / quizData.length) * 100) : 0;

  // ── SETUP ──────────────────────────────────────────────────
  if (phase === "setup") {
    return (
      <Box minHeight="calc(100vh - 130px)" display="flex" alignItems="center"
        justifyContent="center" bgcolor="#F8FAFC" px={2} py={4}>
        <Fade in>
          <Paper elevation={0} sx={{
            p: { xs: 3, sm: 5 }, width: "100%", maxWidth: 440,
            borderRadius: 4, border: "1px solid #BFDBFE",
            boxShadow: "0 20px 60px rgba(37,99,235,0.08)"
          }}>
            <Box textAlign="center" mb={3}>
              <Typography fontSize={42} mb={1}>📝</Typography>
              <Typography variant="h5" fontWeight={800} color="#1E3A8A">
                Quiz Setup
              </Typography>
              <Typography fontSize={14} color="#6B7280">
                Configure your quiz session
              </Typography>
            </Box>

            <Stack spacing={2.5}>
              <FormControl fullWidth>
                <InputLabel>Level</InputLabel>
                <Select label="Level" value={level} onChange={e => setLevel(e.target.value)}
                  sx={{ borderRadius: 2 }}>
                  <MenuItem value="beginner">🟢 Beginner</MenuItem>
                  <MenuItem value="intermediate">🟡 Intermediate</MenuItem>
                  <MenuItem value="advanced">🔴 Advanced</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth>
                <InputLabel>Total Questions</InputLabel>
                <Select label="Total Questions" value={totalQ}
                  onChange={e => setTotalQ(e.target.value)} sx={{ borderRadius: 2 }}>
                  {[5, 10].map(n => (
                    <MenuItem key={n} value={n}>{n} questions</MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Box
                sx={{
                  display: "flex", justifyContent: "space-between",
                  alignItems: "center", p: 1.5,
                  bgcolor: "#EFF6FF", borderRadius: 2
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <TimerIcon sx={{ fontSize: 18, color: "#2563EB" }} />
                  <Typography fontSize={14} color="#1E40AF">
                    Time: <b>{timeMinutes} minutes</b>
                  </Typography>
                </Box>
                <FormControlLabel
                  control={
                    <Switch
                      checked={shuffle}
                      onChange={() => setShuffle(s => !s)}
                      size="small"
                    />
                  }
                  label={<Typography fontSize={13}>Random</Typography>}
                  sx={{ m: 0 }}
                />
              </Box>

              <Button
                size="large"
                fullWidth
                onClick={startQuiz}
                sx={{
                  py: 1.5, fontWeight: 700, fontSize: 15, borderRadius: 2,
                  background: "linear-gradient(135deg, #1E3A8A, #2563EB)",
                  color: "white",
                  boxShadow: "0 4px 15px rgba(37,99,235,0.3)",
                  "&:hover": {
                    background: "linear-gradient(135deg, #1e40af, #3b82f6)",
                    boxShadow: "0 6px 20px rgba(37,99,235,0.4)"
                  }
                }}
              >
                Start Quiz →
              </Button>
            </Stack>
          </Paper>
        </Fade>
      </Box>
    );
  }

  // ── RESULT ─────────────────────────────────────────────────
  if (phase === "result") {
    return (
      <Box minHeight="calc(100vh - 130px)" display="flex" alignItems="center"
        justifyContent="center" bgcolor="#F8FAFC" px={2} py={4}>
        <Fade in>
          <Paper elevation={0} sx={{
            p: { xs: 3, sm: 5 }, width: "100%", maxWidth: 460,
            borderRadius: 4, border: "1px solid #BFDBFE",
            boxShadow: "0 20px 60px rgba(37,99,235,0.08)",
            textAlign: "center"
          }}>
            <Typography fontSize={56} mb={1}>
              {pct >= 80 ? "🏆" : pct >= 50 ? "🎉" : "📚"}
            </Typography>
            <Typography variant="h4" fontWeight={800} color="#1E3A8A" mb={1}>
              Quiz Finished!
            </Typography>

            {/* Score circle */}
            <Box sx={{ position: "relative", display: "inline-flex", my: 3 }}>
              <CircularProgress
                variant="determinate"
                value={pct}
                size={100}
                thickness={5}
                sx={{ color: finalPass ? "#10B981" : "#EF4444" }}
              />
              <Box sx={{
                top: 0, left: 0, bottom: 0, right: 0,
                position: "absolute",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <Typography variant="h6" fontWeight={800} color={finalPass ? "#059669" : "#DC2626"}>
                  {pct}%
                </Typography>
              </Box>
            </Box>

            <Typography fontSize={18} color="#374151" mb={0.5}>
              Score: <b>{score}</b> / {quizData.length}
            </Typography>
            <Chip
              label={finalPass ? "✅ PASSED" : "❌ FAILED"}
              sx={{
                bgcolor: finalPass ? "#DCFCE7" : "#FEE2E2",
                color:   finalPass ? "#166534" : "#991B1B",
                fontWeight: 800, fontSize: 14, px: 1, my: 1
              }}
            />
            <Typography fontSize={14} color="#6B7280" mb={3}>
              Level: {level.charAt(0).toUpperCase() + level.slice(1)}
            </Typography>

            <Stack spacing={2}>
              {finalPass && (
                <Button
                  variant="contained"
                  startIcon={<EmojiEventsIcon />}
                  onClick={() => navigate("/certificate")}
                  sx={{
                    py: 1.3, borderRadius: 2, fontWeight: 700,
                    background: "linear-gradient(135deg, #F59E0B, #D97706)",
                    "&:hover": { background: "linear-gradient(135deg, #FBBF24, #F59E0B)" }
                  }}
                >
                  Get Certificate 🏆
                </Button>
              )}
              <Button
                variant="outlined"
                onClick={() => setPhase("setup")}
                sx={{ borderRadius: 2, borderColor: "#BFDBFE", color: "#1E40AF" }}
              >
                Try Again
              </Button>
            </Stack>
          </Paper>
        </Fade>
      </Box>
    );
  }

  // ── QUIZ ───────────────────────────────────────────────────
  const q = quizData[current];
  const timerColor = timeLeft < 30 ? "#EF4444" : timeLeft < 60 ? "#F59E0B" : "#1E40AF";

  return (
    <Box minHeight="calc(100vh - 130px)" display="flex" alignItems="center"
      justifyContent="center" bgcolor="#F8FAFC" px={2} py={4}>
      <Fade in>
        <Paper elevation={0} sx={{
          p: { xs: 3, sm: 4 }, width: "100%", maxWidth: 560,
          borderRadius: 4, border: "1px solid #BFDBFE",
          boxShadow: "0 20px 60px rgba(37,99,235,0.08)"
        }}>
          {/* HEADER */}
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
              <TimerIcon sx={{ fontSize: 18, color: timerColor }} />
              <Typography fontWeight={700} color={timerColor} fontSize={15}>
                {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}
              </Typography>
            </Box>
            <Chip
              label={`${current + 1} / ${quizData.length}`}
              size="small"
              sx={{ bgcolor: "#EFF6FF", color: "#1E40AF", fontWeight: 700 }}
            />
            <Chip
              label={level}
              size="small"
              sx={{ bgcolor: "#F1F5F9", color: "#475569", fontWeight: 600, textTransform: "capitalize" }}
            />
          </Box>

          {/* PROGRESS */}
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              mb: 3, height: 6, borderRadius: 3,
              bgcolor: "#E5E7EB",
              "& .MuiLinearProgress-bar": {
                background: "linear-gradient(90deg, #1E3A8A, #60A5FA)",
                borderRadius: 3
              }
            }}
          />

          {/* QUESTION */}
          <Typography
            fontWeight={700}
            mb={3}
            fontSize={{ xs: 15, sm: 17 }}
            color="#1E3A8A"
            lineHeight={1.5}
          >
            Q{current + 1}. {q.question}
          </Typography>

          {/* OPTIONS */}
          <RadioGroup value={selected} onChange={e => {
            if (feedback === null) setSelected(e.target.value);
          }}>
            {q.options.map((opt, i) => {
              let bgColor = "white";
              let borderColor = "#E5E7EB";
              if (feedback !== null) {
                if (opt === q.answer) {
                  bgColor = "#DCFCE7"; borderColor = "#86EFAC";
                } else if (opt === selected && opt !== q.answer) {
                  bgColor = "#FEE2E2"; borderColor = "#FCA5A5";
                }
              } else if (selected === opt) {
                bgColor = "#EFF6FF"; borderColor = "#60A5FA";
              }

              return (
                <Box
                  key={i}
                  onClick={() => { if (!feedback) setSelected(opt); }}
                  sx={{
                    mb: 1.5, p: { xs: 1.2, sm: 1.5 },
                    borderRadius: 2,
                    bgcolor: bgColor,
                    border: `1.5px solid ${borderColor}`,
                    cursor: feedback ? "default" : "pointer",
                    transition: "all 0.2s",
                    display: "flex", alignItems: "center", gap: 1.5,
                    "&:hover": feedback ? {} : { borderColor: "#60A5FA", bgcolor: "#EFF6FF" }
                  }}
                >
                  <Radio
                    value={opt}
                    checked={selected === opt}
                    size="small"
                    sx={{ p: 0 }}
                  />
                  <Typography fontSize={{ xs: 13, sm: 14 }} color="#374151">{opt}</Typography>
                </Box>
              );
            })}
          </RadioGroup>

          {/* NEXT BUTTON */}
          <Button
            fullWidth
            disabled={!selected || feedback !== null}
            onClick={handleNext}
            sx={{
              mt: 1, py: 1.4, borderRadius: 2, fontWeight: 700, fontSize: 15,
              background: selected && feedback === null
                ? "linear-gradient(135deg, #1E3A8A, #2563EB)"
                : undefined,
              color: selected && feedback === null ? "white" : undefined,
              boxShadow: selected && feedback === null
                ? "0 4px 15px rgba(37,99,235,0.25)"
                : "none",
              "&:hover": {
                background: selected && feedback === null
                  ? "linear-gradient(135deg, #1e40af, #3b82f6)"
                  : undefined
              }
            }}
          >
            {feedback === "correct" ? "✅ Correct!" :
             feedback === "wrong"   ? "❌ Wrong!" :
             current + 1 === quizData.length ? "Finish Quiz" : "Next Question →"}
          </Button>
        </Paper>
      </Fade>
    </Box>
  );
};

export default Quiz;
const display = $(".display")
$(".btn").on("click", function () {
  const label = $(this).text().trim()
  const content = display.text()
  if ($(this).hasClass("equal")) {
    try {
      const percent = content.replaceAll('%', '/100')
      display.text(eval(percent))
    } catch {
      display.text("error")
    }
  } else if (label === "AC") {
    display.text("0")
  } else if (label === "⌫") {
    display.text(content.length > 1 ? content.slice(0, -1) : "0")
  } else if (label === "±") {
    if (content !== "0") {
      display.text(content.startsWith("-") ? content.slice(1) : "-" + content)
    }
  } else {
    let calc = label
    if (label === "÷") calc = "/"
    if (label === "×") calc = "*"
    if (label === "-") calc = "-"
    display.text(content === "0" ? calc : content + calc)
  }
})

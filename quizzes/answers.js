    function checkAnswers() {
      let score = 0;

      
      const answers = {
        q1: "a",
        q2: "b",
        q3: "a",
        qq1: "b",
        qq2: "b",
        qq3: "a",
        jq1: "a", 
        jq2: "b", 
        jq3: "a",
        pq1: "c", 
        pq2: "b",
        pq3: "b"  


      };

      for (let q in answers) {
        const selected = document.querySelector(`input[name="${q}"]:checked`);
        if (selected && selected.value === answers[q]) {
          score++;
        }else{
      
      const correctOption = document.querySelector(`input[name="${q}"][value="${answers[q]}"]`);
      if (correctOption) {
        correctOption.parentElement.style.color = "#4A6EDB";
      }
      
      if (selected) {
        selected.parentElement.style.color = "red";
      }
      }
    }

          

      document.getElementById("result").innerText =
        "You scored " + score + " out of " + 3;
    }

    //Object.keys(answers).length
// Déclaration d'un tableau constant qui contient tous nos objets citations

const citations = [
            { text: "La vie est ce qui arrive quand vous êtes occupé à faire d'autres plans.", author: "John Lennon" },
            { text: "Le succès n'est pas la clé du bonheur. Le bonheur est la clé du succès.", author: "Albert Schweitzer" },
            { text: "Soyez vous-même, tous les autres sont déjà pris.", author: "Oscar Wilde" },
            { text: "L'imagination est plus importante que le savoir.", author: "Albert Einstein" },
            { text: "La meilleure façon de prédire l'avenir est de le créer.", author: "Peter Drucker" },
            { text: "Le seul moyen de faire du bon travail est d'aimer ce que vous faites.", author: "Steve Jobs" },
            { text: "L'échec est simplement l'opportunité de recommencer, cette fois de façon plus intelligente.", author: "Henry Ford" },
            { text: "Croyez en vos rêves et ils se réaliseront peut-être. Croyez en vous et ils se réaliseront sûrement.", author: "Martin Luther King Jr." },
            { text: "La vie n'est pas d'attendre que l'orage passe, c'est d'apprendre à danser sous la pluie.", author: "Sénèque" },
            { text: "Le bonheur n'est pas quelque chose de prêt à l'emploi. Il vient de vos propres actions.", author: "Dalaï Lama" },
            { text: "Ce qui ne me tue pas me rend plus fort.", author: "Friedrich Nietzsche" },
            { text: "Hier est derrière, demain est un mystère, et aujourd'hui est un cadeau, c'est pourquoi on l'appelle le présent.", author: "Maître Oogway" },
            { text: "Le courage n'est pas l'absence de peur, mais la capacité de vaincre ce qui fait peur.", author: "Nelson Mandela" },
            { text: "La folie, c'est de faire toujours la même chose et de s'attendre à un résultat différent.", author: "Albert Einstein" },
            { text: "Il n'y a qu'une façon d'éviter les critiques : ne rien faire, ne rien dire et n'être rien.", author: "Aristote" }
        ];

        function afficherCitation() {
            const nombreAleatoire = Math.floor(Math.random() * citations.length)
            document.getElementById("citation").innerText = citations[nombreAleatoire].text;
            document.getElementById("auteur").innerText = citations[nombreAleatoire].author;
        }
        afficherCitation()


        
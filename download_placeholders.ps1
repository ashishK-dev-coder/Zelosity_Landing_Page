$images = @(
    "studio/hatha-vinyasa-flow.jpg",
    "corporate/reebok-raahgiri.jpg",
    "healing/reiki-healing-circle.jpg",
    "training/training1.JPG",
    "outdoor/international-yoga-day.jpg",
    "studio/kundalini-evening.jpg",
    "corporate/reliance-yoga-day.jpg",
    "healing/sound-bowl-meditation.jpg",
    "outdoor/pinkathon-deer-park.jpg",
    "training/training2.JPG",
    "training/training3.JPG",
    "training/training4.JPG",
    "studio/dance-yoga-friday.jpg",
    "corporate/adobe-wellness.jpg",
    "studio/yin-yoga-sunday.jpg",
    "healing/nlp-coaching-workshop.jpg",
    "outdoor/yoga-festival-rishikesh.jpg"
)

$i = 0
foreach ($img in $images) {
    $i++
    $path = "public/gallery/$img"
    $dir = Split-Path $path -Parent
    if (!(Test-Path $dir)) {
        New-Item -ItemType Directory -Force -Path $dir | Out-Null
    }
    if (!(Test-Path $path)) {
        Write-Host "Downloading $path..."
        Invoke-WebRequest -Uri "https://picsum.photos/800/600?random=$i" -OutFile $path
    }
}
Write-Host "Done downloading placeholders."

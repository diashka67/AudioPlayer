
let tracks = [
    {
        title: 'This Feeling is Everything',
        artist: 'Barbie, Mattel',
        cover: 'covers/cover1.jpg',
        src: 'songs/ThisFeelingisEverything.mp3',
        lyrics: `It may seem like you're crazy
When you see something that no one else sees
But maybe what they think
Won't really matter too much to me
You can make magic
Shake the trees
And make the mountains move
So can you feel it all around?
Hear the sound got me up
And I don't think I'm coming down
Hey, hey
It's something in the air (oh)
Can't see but it is there (oh)
It's the boom boom beat in my heart
I don't where it ends
But I know where it starts
There is no dream that I can't reach (oh)
Because everything's an opportunity (oh)
To make something from nothing
This feeling is everything
It's everything to me
So can you feel it all around?
Hear the sound got me up
And I don't think I'm coming down
Hey, hey
So can you feel it all around?
Hear the sound got me up
And I don't think I'm coming down
Hey, hey
It's the boom boom beat in my heart
I don't where it ends
But I know where it starts
It's the boom boom beat in my heart
I don't where it ends
But I know where it starts
There is no dream that I can't reach, yeah (oh)
Because everything's an opportunity (oh)
To make something from nothing
This feeling is everything
It's everything to me`
    },
    {
        title: 'Pink ',
        artist: 'Lizzo',
        cover: 'covers/cover2.jpg',
        src: 'songs/Pink.mp3',
        lyrics: `When I wake up in my own pink world
I get up out of bed and wave to my homegirls
Hey, Barbie (hey), she's so cool
All dolled up, just playin' chess by the pool
C'mon, we got important things to do
It's her (ayy), and her (ayy)
And me, and you
In pink, goes with everything
Beautiful from head to toe
I'm read' to go, you know, you know
It's pink
Good enough to drink
We like all the colors, but pink just looks so good on us
What you wearin'? Dress or suit?
Either way, that power looks so good on you
Hey, Barbie, I like your style
If that was really a mirror, you'd see a perfect smile
'Round and 'round and 'round and 'round and
That's my Barbie (go, Barbie, go, Barbie)
That's my Barbie (ooh, ooh, ooh)
That's my Barbie (go Barbie, go, Barbie)
That's my Barbie (ooh, ooh, ooh)
C'mon, we got important things to do
It's her (ayy), and her (ayy)
And me (ayy), and you
In pink, goes with everything (oh, yeah)
Beautiful from head to toe
I'm read' to go, you know, you know
It's pink (pretty pink)
Good enough to drink (oh yeah)
We like all the colors but pink just looks so good on us
P, pretty
I, intelligent
N, never sad
K, cool
Hey, Midge
Never mind`
    },
    {
        title: 'Barbie-Girl',
        artist: 'Aqua',
        cover: 'covers/cover3.jpg',
        src: 'songs/barbiegirl.mp3',
        lyrics: `Hiya, Barbie
Hi, Ken
You want to go for a ride?
Sure, Ken
Jump in
I'm a Barbie girl, in the Barbie world
Life in plastic, it's fantastic
You can brush my hair, undress me everywhere
Imagination, life is your creation
Come on, Barbie, let's go party
I'm a Barbie girl, in the Barbie world
Life in plastic, it's fantastic
You can brush my hair, undress me everywhere
Imagination, life is your creation
I'm a blonde bimbo girl in a fantasy world
Dress me up, make it tight, I'm your dolly
You're my doll, rock'n'roll, feel the glamour in pink
Kiss me here, touch me there, hanky panky
You can touch
You can play
If you say, "I'm always yours" (ooh, oh)
I'm a Barbie girl, in the Barbie world
Life in plastic, it's fantastic
You can brush my hair, undress me everywhere
Imagination, life is your creation
Come on, Barbie, let's go party (ah, ah, ah, yeah)
Come on, Barbie, let's go party (ooh, oh, ooh, oh)
Come on, Barbie, let's go party (ah, ah, ah, yeah)
Come on, Barbie, let's go party (ooh, oh, ooh, oh)
Make me walk, make me talk, do whatever you please
I can act like a star, I can beg on my knees
Come jump in, bimbo friend, let us do it again
Hit the town, fool around, let's go party
You can touch
You can play
If you say, "I'm always yours"
You can touch
You can play
If you say, "I'm always yours"
Come on, Barbie, let's go party (ah, ah, ah, yeah)
Come on, Barbie, let's go party (ooh, oh, ooh, oh)
Come on, Barbie, let's go party (ah, ah, ah, yeah)
Come on, Barbie, let's go party (ooh, oh, ooh, oh)
I'm a Barbie girl, in the Barbie world
Life in plastic, it's fantastic
You can brush my hair, undress me everywhere
Imagination, life is your creation
I'm a Barbie girl, in the Barbie world
Life in plastic, it's fantastic
You can brush my hair, undress me everywhere
Imagination, life is your creation
Come on, Barbie, let's go party (ah, ah, ah, yeah)
Come on, Barbie, let's go party (ooh, oh, ooh oh)
Come on, Barbie, let's go party (ah, ah, ah, yeah)
Come on, Barbie, let's go party (ooh, oh, ooh oh)
Oh, I'm having so much fun
Well, Barbie, we're just getting started
Oh, I love you, Ken`
    }
]

// номер текущей песни
let currentIndex = 0

const listBlock = document.getElementById('listBlock')
const playerBlock = document.getElementById('playerBlock')
const trackList = document.getElementById('trackList')

const audio = document.getElementById('audio')
const coverImg = document.getElementById('coverImg')
const trackTitle = document.getElementById('trackTitle')
const trackArtist = document.getElementById('trackArtist')
const lyricsText = document.getElementById('lyricsText')
const downloadLink = document.getElementById('downloadLink')

const backBtn = document.getElementById('backBtn')
const shuffleBtn = document.getElementById('shuffleBtn')
const prevBtn = document.getElementById('prevBtn')
const playBtn = document.getElementById('playBtn')
const pauseBtn = document.getElementById('pauseBtn')
const nextBtn = document.getElementById('nextBtn')
const lyricsBtn = document.getElementById('lyricsBtn')
const volume = document.getElementById('volume')
const progress = document.getElementById('progress')
const currentTime = document.getElementById('currentTime')
const duration = document.getElementById('duration')

audio.volume = 0.5


// рисуем список треков (1й блок)
function showTrackList() {
    trackList.innerHTML = ''

    for (let i = 0; i < tracks.length; i++) {
        createTrackItem(tracks[i], i)
    }
}

function createTrackItem(track, index) {
    let trackDiv = document.createElement('div')
    trackDiv.className = 'track'
    trackList.append(trackDiv)

    let cover = document.createElement('img')
    cover.src = track.cover
    trackDiv.append(cover)

    let info = document.createElement('div')
    trackDiv.append(info)

    let title = document.createElement('p')
    title.innerText = track.title
    info.append(title)

    let artist = document.createElement('p')
    artist.innerText = track.artist
    info.append(artist)

    // при нажатии на песню переходим на 2й блок
    trackDiv.addEventListener('click', function () {
        currentIndex = index
        loadTrack()

        listBlock.classList.add('hidden')
        playerBlock.classList.remove('hidden')

        audio.play()
    })
}


// подставляем данные текущей песни в плеер (2й блок)
function loadTrack() {
    let track = tracks[currentIndex]

    audio.src = track.src
    coverImg.src = track.cover
    trackTitle.innerText = track.title
    trackArtist.innerText = track.artist
    lyricsText.innerText = track.lyrics
    lyricsText.classList.add('hidden')

    downloadLink.href = track.src
    downloadLink.download = track.title + '.mp3'

    // сбрасываем ползунок
    progress.value = 0
    currentTime.innerText = '0:00'
    duration.innerText = '0:00'
}

function nextTrack() {
    currentIndex++
    if (currentIndex >= tracks.length) {
        currentIndex = 0
    }
    loadTrack()
    audio.play()
}

function prevTrack() {
    currentIndex--
    if (currentIndex < 0) {
        currentIndex = tracks.length - 1
    }
    loadTrack()
    audio.play()
}

// перемешиваем треки
function shuffleTracks() {
    let currentTrack = tracks[currentIndex]

    tracks.sort(function () {
        return Math.random() - 0.5
    })

    // ищем, где теперь текущая песня, чтобы номер не сбился
    currentIndex = tracks.indexOf(currentTrack)
    showTrackList()
}


// переводим секунды в формат 1:05
function formatTime(seconds) {
    let min = Math.floor(seconds / 60)
    let sec = Math.floor(seconds % 60)

    if (sec < 10) {
        sec = '0' + sec
    }

    return min + ':' + sec
}

// пока играет песня, двигаем ползунок
function updateProgress() {
    if (isNaN(audio.duration)) {
        return
    }

    progress.value = audio.currentTime / audio.duration * 100
    currentTime.innerText = formatTime(audio.currentTime)
    duration.innerText = formatTime(audio.duration)
}


playBtn.addEventListener('click', function () {
    audio.play()
})

pauseBtn.addEventListener('click', function () {
    audio.pause()
})
nextBtn.addEventListener('click', nextTrack)
prevBtn.addEventListener('click', prevTrack)
shuffleBtn.addEventListener('click', shuffleTracks)

// назад к списку (музыка продолжает играть)
backBtn.addEventListener('click', function () {
    playerBlock.classList.add('hidden')
    listBlock.classList.remove('hidden')
})

// перемотка: двигаем ползунок руками
progress.addEventListener('input', function () {
    audio.currentTime = progress.value / 100 * audio.duration
})

audio.addEventListener('timeupdate', updateProgress)
audio.addEventListener('loadedmetadata', updateProgress)

// громкость
volume.addEventListener('input', function () {
    audio.volume = volume.value
})

// показать / спрятать текст песни
lyricsBtn.addEventListener('click', function () {
    lyricsText.classList.toggle('hidden')
})

// когда песня закончилась - включаем следующую
audio.addEventListener('ended', nextTrack)

showTrackList()

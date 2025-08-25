
import Item from './Item'


function Lista(){

    return(

        <div className='track-list'>

            <h2> My list!  </h2>

            
            <ul>


            <Item nome ='HOME - HOLD'
            genero='Vaporwave' artista='Amathyst'
            ano_lancamento={2019} album='Não Possui'/>

            <br/>

            <Item nome ='Her Eyes (Slowed)'
            genero='Indie' artista='Narvent'
            ano_lancamento={2024} album=' 2024 Black 17 Media, LLC.'/>

            <br/>

            <Item nome ='Dearly Beloved'
            genero='OST' artista='Yoko Shimomura'
            ano_lancamento={2023} album='KINGDOM HEARTS II Version'/>

            <br/>

            <Item nome ='Lonely Lies, GOLDKID$ '
            genero='Slowed Audio' artista=' Lonely Lies & GOLDKID$!'
            ano_lancamento={2024} album='Blade Runner 2049 '/>

            <br/>

            <Item nome ='Soundcritters - Hope of Magnus'
            genero='Epic Powerful Vocal Uplifting Dramatic Action' artista='Soundcritters'
            ano_lancamento={2015} album='Starbound'/>

            <br/>

            <Item nome ='Two Sleepy'
            genero='Chill - lOFI' artista='Aaron-Jaye Mercado'
            ano_lancamento={2017} album='Discography'/>

            <br/>

            <Item nome ='Die for you'
            genero='Indie' artista='Joji'
            ano_lancamento={2022} album='SMITHEREENS'/>

            <br/>

            <Item nome ='Snowfall'
            genero='Indie' artista='øneheart x Reidenshi '
            ano_lancamento={2022} album='Snowfall '/>

            <br/>

            <Item nome ='Ghost Waltz'
            genero='Lyricist' artista='Abel Korzeniowski'
            ano_lancamento={2018} album='Penny Dreadful: Seasons 2 & 3'/>

            <br/>

            <Item nome ='Glimmer Of Hope'
            genero='Choir Vocal Beautiful Orchestral ' artista='Ivan Torrent'
            ano_lancamento={2014} album='Reverie'/>

            </ul>



        </div>


    )
}
export default Lista
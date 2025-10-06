import React, { Suspense, useEffect, useState } from 'react';
import Book from '../Book/Book';

const Books = ({data}) => {
    const [allBooks,setAllBooks] =useState([]);

    // useEffect(()=>{
    //     fetch('https://raw.githubusercontent.com/ProgrammingHero1/boi-poka-Book-Vibe-Resources/refs/heads/main/data/booksData.json')
    //     .then(res=>res.json())
    //     .then(data=>setAllBooks(data))
    // },[])

    // const bookPromise = fetch('/booksData.json').then(res=>res.json())

    return (
        <div>
            <h1 className='text-3xl text-center p-6'>books</h1>
            <Suspense fallback={<span>LODING....</span>}>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                    {
                    data.map((singleBook)=><Book
                    singleBook={singleBook}
                    key={singleBook.bookId}></Book>)
                    }
                </div>
            {/* <Book></Book> */}
            </Suspense>
            
        </div>
    );
};

export default Books;
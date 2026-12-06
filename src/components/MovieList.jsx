import React from 'react';

function MovieList({ movies}) {
    return (
        <div className = "table-container">
            <table>
                <thead>
                    <tr>    
                        <th>Title</th>
                        <th>Genre</th>
                        <th>Year</th>
                    </tr>
                </thead>
                <tbody>
                    {movies.map((movie) => (
                        <tr key={`${movie.title}-${movie.year}`}>
                            <td data-label="Title">{movie.title}</td>
                            <td data-label="Genre"><span className="genre-tag">{movie.genre}</span></td>
                            <td data-label="Year">{movie.year}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default MovieList;

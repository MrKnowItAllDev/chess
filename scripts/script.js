'use strict';

function Piece(type, color, x = 0, y = 0) {
    this.type = type;
    this.color = color;
    this.piece = `./assets/${color}/${type}.png`;
    this.canMove= false;
    this.moves = [];
    this.hasMoved = false;
    this.pos = { x: x, y: y };
    this.startPos = { x: x, y: y };
    this.isPawn = type === 'pawn';
    this.canEat = false;
    this.value = 0;
    this.getMoves = function (fn, params) {
        return fn(params);
    }
}

function getKingMoves() {

}

function getQueenMoves() {

}

function getBishopMoves() {

}

function getKnightMoves() {

}

function getRookMoves() {

}

function getPawnMoves() {

}

function main() {
    createBoard();
    const pawnB = new Piece('pawn','black');
    const knightB= new Piece('knight','black');
    const rookB = new Piece('rook','black');
    const bishopB = new Piece('bishop','black');
    const queenB = new Piece('queen','black');
    const kingB = new Piece('king','black');

    const pawnW = new Piece('pawn', 'white');
    const rookW = new Piece('rook', 'white');
    const knightW = new Piece('knight', 'white');
    const bishopW = new Piece('bishop', 'white');
    const queenW = new Piece('queen', 'white');
    const kingW = new Piece('king', 'white');

    const pieces = {
        white: [
            pawnW,
            rookW,
            knightW,
            bishopW,
            queenW,
            kingW
        ],
        black: [
            pawnB,
            rookB,
            knightB,
            bishopB,
            queenB,
            kingB
        ],
    };

    const tiles = Array.from(document.querySelectorAll('div'));
    const tilesInfo = [];

    for (const tile of tiles) {
        const childNode = tile.childNodes[0];
        tilesInfo.push(
            {
                id: childNode.id,
                vPos: childNode.id.slice(0, 1),
                pos: {
                    x: parseInt(childNode.id.slice(1).split('-')[0]),
                    y: parseInt(childNode.id.slice(1).split('-')[1]),
                }
            }
        );
    }
    attachToNode(tilesInfo);
}

function attachToNode(tiles) {
    const nodeDict = {};

    tiles.forEach((tile) => {
        const nodeId = tile.id.slice(1);
        nodeDict[nodeId] = document.querySelector(`#${tile.id}`);
    });

    let pos = 1;
    while (pos <= 8) {
        const x = String.fromCharCode(96 + pos);
        const pawnW = new Piece('pawn', 'white', pos, 7);
        const pawnB = new Piece('pawn', 'black', pos, 2);
        document.querySelector(`#${x}${pawnW.pos.x}-${pawnW.pos.y}`).src = pawnW.piece;
        document.querySelector(`#${x}${pawnB.pos.x}-${pawnB.pos.y}`).src = pawnB.piece;
        pos++;
    }
}

function createBoard() {
    const board = document.querySelector('#chess_-board');
    const tileWidth = (board.offsetWidth - 2) / 8;
    const tileHeight = (board.offsetHeight - 2) / 8;

    let charCode  = 97;
    for (let i = 8; i > 0; i--) {
        for (let j = 0; j < 8; j++) {
            const tile = document.createElement('div');
            const img = document.createElement('img');

            tile.setAttribute('style', `width: ${tileWidth}px; height: ${tileHeight}px;`);
            tile.setAttribute('id', `${String.fromCharCode(charCode++)}${i}`);

            img.setAttribute('id', `${String.fromCharCode(charCode - 1)}${j+1}-${charCode - (charCode - i)}`);
            img.setAttribute('style', `width: ${tileWidth / 2}px; height: ${tileHeight / 2}px;`);

            tile.classList.add('tile');
            tile.style.backgroundColor = (i + j) % 2 === 0 ? 'rgba(75,46,0,0.99)' : '#e8e8e8';

            board.appendChild(tile);
            tile.appendChild(img);
        }
        charCode = 97;
    }
}

let num = 97;
console.log(String.fromCharCode(num));
main();

// In pass-and-play, named players vote once for someone else's reply.
// Extra audience members may vote for any visible reply.
function sayLocalVoters(g){
 const players=g.names.map((_,i)=>i).filter(i=>g.answers.some(a=>a.person!==i));
 return players.concat(Array(g.voters).fill(null));
}
function sayLocalCanVote(g,index){
 return g.phase==='vote' && g.voter>=0 && g.voter<g.voteOrder.length &&
   !!g.answers[index] && g.answers[index].person!==g.voteOrder[g.voter];
}
function sayLocalVoterName(g){
 const player=g.voteOrder[g.voter];
 return player===null?'Audience voter '+(g.voteOrder.slice(0,g.voter).filter(i=>i===null).length+1):g.names[player];
}

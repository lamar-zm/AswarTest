let frames=[1,2,3,5,6,10,11,16]




function findMissingRanges(frames){
  if(!frames || frames.length===0){
    return {gaps:[], longest_gap:[], missing_count:0}
  }

  let maxF=0
  for (let f of frames){
    if(f>maxF) maxF=f
  }

  let seen=new Array(maxF+1).fill(false)
  for (let f of frames){
    seen[f]=true
  }

  let gps=[]
  let i=1
  while(i<=maxF){
    if(!seen[i]){
      let st=i
      while(i<=maxF && !seen[i]){
        i++
      }
      let en=i-1
      gps.push([st,en])
    }
    i++
  }

  let lgp=[]
  let mlen=0
  for (let g of gps){
    let len=g[1]-g[0]+1
    if(len>mlen){
      mlen=len
      lgp=g
    }
  }

  let mc=0
  for (let g of gps){
    mc+=g[1]-g[0]+1
  }

  return {gaps:gps,longest_gap:lgp,missing_count:mc}
}

console.log(findMissingRanges(frames))

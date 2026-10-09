/* Tarayıcı servis adaptörü; secret anahtar veya ayrı sunucu gerektirmez. */
window.LeagueBackend=Object.freeze({
  submitScore:(username,score,league)=>SupabaseLeague.submitScore(username,score,league),
  submitRound:entry=>SupabaseLeague.submitRound(entry),
  getLeague:league=>SupabaseLeague.getLeague(league),
  getLeaderboard:()=>SupabaseLeague.getLeaderboard(),
  getView:(username,scope)=>SupabaseLeague.getView(username,scope),
  subscribe:(onChange,onStatus)=>SupabaseLeague.subscribeLeaderboard(onChange,onStatus),
  flush:()=>SupabaseLeague.flushScores()
});

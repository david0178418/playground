const words = function (list: string) {
	return list.trim().split(/\s+/);
};

export const verbs = words(`
Abandon Betray Forsake Renounce Denounce Banish Reject Condemn Disown Expel
Protect Guard Defend Shelter Rescue Shield Spare Preserve Hide Escort
Discover Uncover Reveal Expose Decode Trace Unearth Explore Seek Locate
Break Destroy Shatter Burn Ruin Topple Wreck Divide Sever Erase
Build Rebuild Restore Repair Heal Renew Mend Revive Reclaim Reunite
Steal Seize Capture Claim Take Plunder Trade Offer Exchange Sell
Deceive Mislead Trick Impersonate Forge Conceal Disguise Distract Frame Manipulate
Confront Challenge Threaten Attack Ambush Strike Invade Besiege Defeat Overthrow
Follow Pursue Hunt Track Observe Watch Investigate Inspect Question Test
Escape Flee Evade Avoid Resist Survive Outrun Endure Withstand Overcome
Trust Doubt Fear Love Envy Admire Honor Mourn Forgive Remember
Demand Request Refuse Accept Grant Deny Promise Swear Keep Repay
Delay Hasten Interrupt Prevent Stop Begin Finish Repeat Reverse Change
Cross Enter Leave Reach Visit Return Pass Circle Climb Traverse
Summon Call Invite Welcome Warn Inform Teach Guide Lead Inspire
Unite Gather Recruit Rally Organize Command Control Rule Bind Free
Open Close Unlock Seal Trap Bury Retrieve Release Deliver Carry
Sacrifice Lose Spend Waste Risk Gain Earn Win Inherit Share
Awaken Disturb Haunt Corrupt Infect Transform Consume Twist Weaken Strengthen
Interpret Predict Rewrite Record Forget Imagine Invent Create Design Choose
`);

export const nouns = words(`
Ally Rival Stranger Friend Enemy Companion Guardian Mentor Apprentice Witness
Leader Heir Rebel Outcast Traitor Spy Messenger Courier Merchant Thief
Prisoner Refugee Wanderer Hunter Survivor Healer Scholar Artist Soldier Child
Family Kinship Bloodline Ancestry Legacy Marriage Bond Friendship Loyalty Alliance
Oath Vow Pact Treaty Contract Bargain Debt Favor Duty Obligation
Secret Mystery Clue Evidence Rumor Lie Truth Riddle Answer Confession
Knowledge Wisdom Memory Dream Vision Prophecy Omen Symbol Sign Warning
Map Letter Diary Message Code Report Archive Book Portrait Name
Power Authority Influence Wealth Status Fame Reputation Glory Ambition Pride
Throne Crown Council Court Trial Justice Judgment Law Order Sentence
Revolt Uprising War Battle Siege Truce Peace Victory Surrender Retreat
Threat Danger Crisis Disaster Accident Raid Pursuit Flight Peril Conflict
Terror Anger Grief Shame Guilt Regret Sorrow Anxiety Despair Hatred
Hope Joy Mercy Courage Dignity Faith Patience Passion Desire Freedom
Loss Exile Betrayal Revenge Punishment Curse Wound Scar Illness Death
Birth Awakening Reunion Recovery Renewal Forgiveness Redemption Miracle Blessing Gift
Chance Fortune Opportunity Reward Treasure Prize Bounty Inheritance Payment Profit
Supply Hunger Thirst Rest Medicine Fuel Water Food Harvest Resource
Home Sanctuary Haven Refuge Camp Fortress Prison Hideout Temple Tower
Village City Market Harbor Border Capital Kingdom Territory Colony Frontier
Road Path Passage Bridge Gate Door Tunnel Crossing Threshold Exit
Forest River Mountain Valley Desert Island Cave Lake Ocean Garden
Storm Flood Fire Ice Mist Wind Rain Lightning Earthquake Drought
Sun Moon Star Sky Horizon Dawn Dusk Night Shadow Light
Beast Swarm Predator Prey Flock Pack Nest Seed Root Thorn
Key Mirror Mask Blade Ring Chain Rope Lantern Compass Clock
Weapon Tool Machine Vessel Vehicle Cargo Relic Artifact Monument Idol
Voice Echo Song Silence Sound Footprint Trail Scent Signal Cry
Time Past Future Fate Destiny Deadline Cycle Ending Beginning Moment
Mission Quest Plan Scheme Ceremony Festival Meeting Journey Obstacle Choice
`);

export const adjectives = words(`
Ancient Forgotten Lost Buried Abandoned Ruined Crumbling Weathered Faded Timeless
Hidden Covert Veiled Masked Invisible Unseen Silent Unspoken Nameless Unknown
Forbidden Cursed Haunted Doomed Twisted Rotten Poisoned Tainted Broken Hollow
Sacred Blessed Honored Beloved Cherished Trusted Loyal Faithful Noble Just
Strange Uncanny Bizarre Impossible Unnatural Alien Familiar Unexpected Rare Unique
Bright Shining Golden Silver Pale Crimson Dark Black White Colorless
Cold Frozen Burning Warm Bitter Sweet Sharp Rough Heavy Fragile
Distant Nearby Remote Isolated Lonely Empty Crowded Narrow Vast Endless
Restless Wild Fierce Violent Hostile Dangerous Deadly Savage Ruthless Cruel
Gentle Calm Quiet Peaceful Kind Patient Tender Generous Merciful Honest
Wounded Weary Weak Sick Hungry Desperate Afraid Shaken Trapped Helpless
Bold Brave Reckless Defiant Proud Stubborn Strong Mighty Fearless Relentless
False Deceptive Suspicious Cunning Treacherous Elusive Uncertain Unreliable Ambiguous Mysterious
New Young Fresh Rising Growing Budding Returning Reborn Restored Reclaimed
Last Final Failing Dying Vanishing Fleeting Temporary Sudden Urgent Inevitable
Divided Torn Scattered Fractured Split United Shared Bound Tangled Linked
Stolen Missing Stashed Guarded Locked Sealed Unlocked Exposed Vulnerable Unclaimed
Costly Precious Worthless Valuable Scarce Abundant Cheap Lavish Staggering Modest
Beautiful Elegant Delicate Graceful Radiant Vivid Vibrant Lush Flourishing Perfect
Moving Shifting Whispering Screaming Trembling Waiting Watching Wandering Sleeping Falling
`);

export const adverbs = words(`
Strangely Oddly Eerily Unnaturally Unusually Surprisingly Unexpectedly Suspiciously Curiously Uncannily
Barely Nearly Almost Partly Entirely Utterly Wholly Completely Absolutely Perfectly
Beautifully Terribly Dreadfully Painfully Tragically Sadly Bitterly Mercifully Wonderfully Delightfully
Dangerously Fatally Gravely Remarkably Exceptionally Extremely Deeply Intensely Fiercely Overwhelmingly
Suddenly Slowly Gradually Rapidly Briefly Momentarily Finally Recently Constantly Forever
Secretly Openly Clearly Apparently Seemingly Obviously Visibly Truly Genuinely Falsely
Quietly Loudly Silently Softly Gently Violently Wildly Boldly Calmly Deliberately
Impossibly Incredibly Unbelievably Undeniably Unmistakably Unaccountably Mysteriously Magically Miraculously Hopelessly
Still Already Always Never Once Again Eternally Newly Rarely Usually
Equally Doubly Infinitely Relatively Especially Uncomfortably Deceptively Alarmingly Hauntingly Disturbingly
`);

export const vocabulary = [...new Set([...verbs, ...nouns, ...adjectives, ...adverbs])];

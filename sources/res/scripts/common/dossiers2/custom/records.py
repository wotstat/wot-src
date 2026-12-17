from __future__ import absolute_import
from future.utils import lmap, viewitems
RECORDS = (
 (
  b'total', b'creationTime', b'p', b'I', 4000000001L),
 (
  b'total', b'lastBattleTime', b'p', b'I', 4000000001L),
 (
  b'total', b'battleLifeTime', b'p', b'I', 4000000001L),
 (
  b'total', b'treesCut', b'p', b'H', 65535),
 (
  b'total', b'mileage', b'p', b'I', 4000000001L),
 (
  b'total', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'a15x15', b'xp', b'p', b'I', 4000000001L),
 (
  b'a15x15', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'a15x15', b'wins', b'p', b'I', 4000000001L),
 (
  b'a15x15', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'a15x15', b'losses', b'p', b'I', 4000000001L),
 (
  b'a15x15', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'a15x15', b'frags', b'p', b'I', 4000000001L),
 (
  b'a15x15', b'frags8p', b'p', b'I', 4000000001L),
 (
  b'a15x15', b'shots', b'p', b'I', 4000000001L),
 (
  b'a15x15', b'directHits', b'p', b'I', 4000000001L),
 (
  b'a15x15', b'spotted', b'p', b'I', 4000000001L),
 (
  b'a15x15', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'a15x15', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'a15x15', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'a15x15', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'a15x15', b'xpBefore8_8', b'p', b'I', 4000000001L),
 (
  b'a15x15', b'battlesCountBefore8_8', b'p', b'I', 4000000001L),
 (
  b'a15x15', b'battlesCountBefore9_0', b'p', b'I', 4000000001L),
 (
  b'a15x15_2', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'a15x15_2', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'a15x15_2', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'a15x15_2', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'a15x15_2', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'a15x15_2', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'a15x15_2', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'a15x15_2', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'a15x15_2', b'piercings', b'p', b'I', 4000000001L),
 (
  b'a15x15_2', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'a15x15_2', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'a15x15_2', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'a15x15_2', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'a15x15_2', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'company', b'xp', b'p', b'I', 4000000001L),
 (
  b'company', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'company', b'wins', b'p', b'I', 4000000001L),
 (
  b'company', b'losses', b'p', b'I', 4000000001L),
 (
  b'company', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'company', b'frags', b'p', b'I', 4000000001L),
 (
  b'company', b'shots', b'p', b'I', 4000000001L),
 (
  b'company', b'directHits', b'p', b'I', 4000000001L),
 (
  b'company', b'spotted', b'p', b'I', 4000000001L),
 (
  b'company', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'company', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'company', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'company', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'company', b'xpBefore8_9', b'p', b'I', 4000000001L),
 (
  b'company', b'battlesCountBefore8_9', b'p', b'I', 4000000001L),
 (
  b'company', b'battlesCountBefore9_0', b'p', b'I', 4000000001L),
 (
  b'company2', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'company2', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'company2', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'company2', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'company2', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'company2', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'company2', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'company2', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'company2', b'piercings', b'p', b'I', 4000000001L),
 (
  b'company2', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'company2', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'company2', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'company2', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'company2', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'clan', b'xp', b'p', b'I', 4000000001L),
 (
  b'clan', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'clan', b'wins', b'p', b'I', 4000000001L),
 (
  b'clan', b'losses', b'p', b'I', 4000000001L),
 (
  b'clan', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'clan', b'frags', b'p', b'I', 4000000001L),
 (
  b'clan', b'shots', b'p', b'I', 4000000001L),
 (
  b'clan', b'directHits', b'p', b'I', 4000000001L),
 (
  b'clan', b'spotted', b'p', b'I', 4000000001L),
 (
  b'clan', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'clan', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'clan', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'clan', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'clan', b'xpBefore8_9', b'p', b'I', 4000000001L),
 (
  b'clan', b'battlesCountBefore8_9', b'p', b'I', 4000000001L),
 (
  b'clan', b'battlesCountBefore9_0', b'p', b'I', 4000000001L),
 (
  b'clan2', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'clan2', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'clan2', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'clan2', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'clan2', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'clan2', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'clan2', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'clan2', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'clan2', b'piercings', b'p', b'I', 4000000001L),
 (
  b'clan2', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'clan2', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'clan2', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'clan2', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'clan2', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'xp', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'wins', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'losses', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'frags', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'frags8p', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'shots', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'directHits', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'spotted', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'piercings', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'battlesCountBefore9_0', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'a7x7', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'xp', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'wins', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'losses', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'frags', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'frags8p', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'shots', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'directHits', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'spotted', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'piercings', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'rated7x7', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'historical', b'xp', b'p', b'I', 4000000001L),
 (
  b'historical', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'historical', b'wins', b'p', b'I', 4000000001L),
 (
  b'historical', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'historical', b'losses', b'p', b'I', 4000000001L),
 (
  b'historical', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'historical', b'frags', b'p', b'I', 4000000001L),
 (
  b'historical', b'frags8p', b'p', b'I', 4000000001L),
 (
  b'historical', b'shots', b'p', b'I', 4000000001L),
 (
  b'historical', b'directHits', b'p', b'I', 4000000001L),
 (
  b'historical', b'spotted', b'p', b'I', 4000000001L),
 (
  b'historical', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'historical', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'historical', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'historical', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'historical', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'historical', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'historical', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'historical', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'historical', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'historical', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'historical', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'historical', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'historical', b'piercings', b'p', b'I', 4000000001L),
 (
  b'historical', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'historical', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'historical', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'historical', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'historical', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'fallout', b'xp', b'p', b'I', 4000000001L),
 (
  b'fallout', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'fallout', b'wins', b'p', b'I', 4000000001L),
 (
  b'fallout', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'fallout', b'losses', b'p', b'I', 4000000001L),
 (
  b'fallout', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'fallout', b'frags', b'p', b'I', 4000000001L),
 (
  b'fallout', b'frags8p', b'p', b'I', 4000000001L),
 (
  b'fallout', b'shots', b'p', b'I', 4000000001L),
 (
  b'fallout', b'directHits', b'p', b'I', 4000000001L),
 (
  b'fallout', b'spotted', b'p', b'I', 4000000001L),
 (
  b'fallout', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'fallout', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'fallout', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'fallout', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'fallout', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'fallout', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'fallout', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'fallout', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'fallout', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'fallout', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'fallout', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'fallout', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'fallout', b'piercings', b'p', b'I', 4000000001L),
 (
  b'fallout', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'fallout', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'fallout', b'winPoints', b'p', b'I', 4000000001L),
 (
  b'fallout', b'flagCapture', b'p', b'I', 4000000001L),
 (
  b'fallout', b'soloFlagCapture', b'p', b'I', 4000000001L),
 (
  b'fallout', b'coins', b'p', b'I', 4000000001L),
 (
  b'fallout', b'avatarDamageDealt', b'p', b'I', 4000000001L),
 (
  b'fallout', b'avatarKills', b'p', b'I', 4000000001L),
 (
  b'fallout', b'resourceAbsorbed', b'p', b'I', 4000000001L),
 (
  b'fallout', b'deathCount', b'p', b'I', 4000000001L),
 (
  b'fallout', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'fallout', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'fallout', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'xp', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'wins', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'losses', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'frags', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'frags8p', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'shots', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'directHits', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'spotted', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'piercings', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'fortBattles', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'xp', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'wins', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'losses', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'frags', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'frags8p', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'shots', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'directHits', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'spotted', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'piercings', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'fortSorties', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'xp', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'wins', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'losses', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'frags', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'frags8p', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'shots', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'directHits', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'spotted', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'piercings', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'fortBattlesInClan', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'xp', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'wins', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'losses', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'frags', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'frags8p', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'shots', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'directHits', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'spotted', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'piercings', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'fortSortiesInClan', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'max15x15', b'maxXP', b'p', b'H', 60001),
 (
  b'max15x15', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'max15x15', b'maxFrags', b'p', b'B', 201),
 (
  b'max15x15', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'max15x15', b'maxDamage', b'p', b'H', 60001),
 (
  b'max15x15', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'max15x15', b'maxAssisted', b'p', b'H', 60001),
 (
  b'max15x15', b'maxAssistedVehicle', b'p', b'I', 4294967295L),
 (
  b'max15x15', b'maxDamageBlockedByArmor', b'p', b'H', 60001),
 (
  b'max15x15', b'maxDamageBlockedByArmorVehicle', b'p', b'I', 4294967295L),
 (
  b'max7x7', b'maxXP', b'p', b'H', 60001),
 (
  b'max7x7', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'max7x7', b'maxFrags', b'p', b'B', 201),
 (
  b'max7x7', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'max7x7', b'maxDamage', b'p', b'H', 60001),
 (
  b'max7x7', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'maxRated7x7', b'maxXP', b'p', b'H', 60001),
 (
  b'maxRated7x7', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxRated7x7', b'maxFrags', b'p', b'B', 201),
 (
  b'maxRated7x7', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxRated7x7', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxRated7x7', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'maxHistorical', b'maxXP', b'p', b'H', 60001),
 (
  b'maxHistorical', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxHistorical', b'maxFrags', b'p', b'B', 201),
 (
  b'maxHistorical', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxHistorical', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxHistorical', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'maxFortBattles', b'maxXP', b'p', b'H', 60001),
 (
  b'maxFortBattles', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxFortBattles', b'maxFrags', b'p', b'B', 201),
 (
  b'maxFortBattles', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxFortBattles', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxFortBattles', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'maxFortSortiesInClan', b'maxXP', b'p', b'H', 60001),
 (
  b'maxFortSortiesInClan', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxFortSortiesInClan', b'maxFrags', b'p', b'B', 201),
 (
  b'maxFortSortiesInClan', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxFortSortiesInClan', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxFortSortiesInClan', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'maxFortBattlesInClan', b'maxXP', b'p', b'H', 60001),
 (
  b'maxFortBattlesInClan', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxFortBattlesInClan', b'maxFrags', b'p', b'B', 201),
 (
  b'maxFortBattlesInClan', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxFortBattlesInClan', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxFortBattlesInClan', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'maxFortSorties', b'maxXP', b'p', b'H', 60001),
 (
  b'maxFortSorties', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxFortSorties', b'maxFrags', b'p', b'B', 201),
 (
  b'maxFortSorties', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxFortSorties', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxFortSorties', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'maxFallout', b'maxXP', b'p', b'H', 60001),
 (
  b'maxFallout', b'maxFrags', b'p', b'B', 201),
 (
  b'maxFallout', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxFallout', b'maxWinPoints', b'p', b'H', 60001),
 (
  b'maxFallout', b'maxCoins', b'p', b'H', 60001),
 (
  b'maxFallout', b'maxFragsWithAvatar', b'p', b'B', 201),
 (
  b'maxFallout', b'maxDamageWithAvatar', b'p', b'H', 60001),
 (
  b'achievements', b'fragsBeast', b'p', b'I', 4000000001L),
 (
  b'achievements', b'fragsSinai', b'p', b'I', 4000000001L),
 (
  b'achievements', b'fragsPatton', b'p', b'I', 4000000001L),
 (
  b'achievements', b'movingAvgDamage', b'p', b'H', 60001),
 (
  b'achievements', b'damageRating', b'p', b'H', 10000),
 (
  b'achievements', b'warrior', b'p', b'H', 60001),
 (
  b'achievements', b'invader', b'p', b'H', 60001),
 (
  b'achievements', b'sniper', b'p', b'H', 60001),
 (
  b'achievements', b'defender', b'p', b'H', 60001),
 (
  b'achievements', b'steelwall', b'p', b'H', 60001),
 (
  b'achievements', b'supporter', b'p', b'H', 60001),
 (
  b'achievements', b'scout', b'p', b'H', 60001),
 (
  b'achievements', b'evileye', b'p', b'H', 60001),
 (
  b'achievements', b'battleHeroes', b'p', b'H', 60001),
 (
  b'achievements', b'sniper2', b'p', b'H', 60001),
 (
  b'achievements', b'mainGun', b'p', b'H', 60001),
 (
  b'achievements', b'sniperSeries', b'p', b'H', 60001),
 (
  b'achievements', b'maxSniperSeries', b'p', b'H', 60001),
 (
  b'achievements', b'invincibleSeries', b'p', b'B', 201),
 (
  b'achievements', b'maxInvincibleSeries', b'p', b'B', 201),
 (
  b'achievements', b'diehardSeries', b'p', b'B', 201),
 (
  b'achievements', b'maxDiehardSeries', b'p', b'B', 201),
 (
  b'achievements', b'killingSeries', b'p', b'B', 201),
 (
  b'achievements', b'maxKillingSeries', b'p', b'B', 201),
 (
  b'achievements', b'piercingSeries', b'p', b'B', 201),
 (
  b'achievements', b'maxPiercingSeries', b'p', b'B', 201),
 (
  b'achievements', b'WFC2014WinSeries', b'p', b'B', 201),
 (
  b'achievements', b'maxWFC2014WinSeries', b'p', b'B', 201),
 (
  b'achievements', b'deathTrackWinSeries', b'p', b'B', 201),
 (
  b'achievements', b'maxDeathTrackWinSeries', b'p', b'B', 201),
 (
  b'achievements', b'EFC2016WinSeries', b'p', b'H', 60001),
 (
  b'achievements', b'maxEFC2016WinSeries', b'p', b'H', 60001),
 (
  b'achievements', b'medalKay', b'p', b'B', 4),
 (
  b'achievements', b'medalCarius', b'p', b'B', 4),
 (
  b'achievements', b'medalKnispel', b'p', b'B', 4),
 (
  b'achievements', b'medalPoppel', b'p', b'B', 4),
 (
  b'achievements', b'medalAbrams', b'p', b'B', 4),
 (
  b'achievements', b'medalLeClerc', b'p', b'B', 4),
 (
  b'achievements', b'medalLavrinenko', b'p', b'B', 4),
 (
  b'achievements', b'medalEkins', b'p', b'B', 4),
 (
  b'achievements', b'markOfMastery', b'p', b'B', 4),
 (
  b'achievements', b'marksOfMasteryCount1', b'p', b'H', 60001),
 (
  b'achievements', b'marksOfMasteryCount2', b'p', b'H', 60001),
 (
  b'achievements', b'marksOfMasteryCount3', b'p', b'H', 60001),
 (
  b'achievements', b'marksOfMasteryCount4', b'p', b'H', 60001),
 (
  b'achievements', b'marksOnGun', b'p', b'B', 3),
 (
  b'achievements', b'medalWittmann', b'p', b'H', 60001),
 (
  b'achievements', b'medalRadleyWalters', b'p', b'H', 60001),
 (
  b'achievements', b'medalLafayettePool', b'p', b'H', 60001),
 (
  b'achievements', b'heroesOfRassenay', b'p', b'H', 60001),
 (
  b'achievements', b'medalBillotte', b'p', b'H', 60001),
 (
  b'achievements', b'medalBrunoPietro', b'p', b'H', 60001),
 (
  b'achievements', b'medalTarczay', b'p', b'H', 60001),
 (
  b'achievements', b'medalBurda', b'p', b'H', 60001),
 (
  b'achievements', b'medalPascucci', b'p', b'H', 60001),
 (
  b'achievements', b'medalDumitru', b'p', b'H', 60001),
 (
  b'achievements', b'medalOskin', b'p', b'H', 60001),
 (
  b'achievements', b'medalLehvaslaiho', b'p', b'H', 60001),
 (
  b'achievements', b'medalNikolas', b'p', b'H', 60001),
 (
  b'achievements', b'medalBrothersInArms', b'p', b'H', 60001),
 (
  b'achievements', b'medalCrucialContribution', b'p', b'H', 60001),
 (
  b'achievements', b'medalOrlik', b'p', b'H', 60001),
 (
  b'achievements', b'medalHalonen', b'p', b'H', 60001),
 (
  b'achievements', b'medalKolobanov', b'p', b'H', 60001),
 (
  b'achievements', b'medalFadin', b'p', b'H', 60001),
 (
  b'achievements', b'medalDeLanglade', b'p', b'H', 60001),
 (
  b'achievements', b'medalTamadaYoshio', b'p', b'H', 60001),
 (
  b'singleAchievements', b'titleSniper', b'p', b'B', 1),
 (
  b'singleAchievements', b'invincible', b'p', b'B', 1),
 (
  b'singleAchievements', b'diehard', b'p', b'B', 1),
 (
  b'singleAchievements', b'handOfDeath', b'p', b'B', 1),
 (
  b'singleAchievements', b'armorPiercer', b'p', b'B', 1),
 (
  b'singleAchievements', b'WFC2014', b'p', b'B', 1),
 (
  b'singleAchievements', b'EFC2016', b'p', b'B', 1),
 (
  b'singleAchievements', b'aimer', b'p', b'B', 1),
 (
  b'singleAchievements', b'deathTrack', b'p', b'B', 1),
 (
  b'singleAchievements', b'firstMerit', b'p', b'B', 1),
 (
  b'singleAchievements', b'tankwomen', b'p', b'B', 1),
 (
  b'singleAchievements', b'operationWinter', b'p', b'B', 1),
 (
  b'singleAchievements', b'victoryMarch', b'p', b'B', 1),
 (
  b'singleAchievements', b'fallout', b'p', b'B', 1),
 (
  b'singleAchievements', b'fallout2', b'p', b'B', 1),
 (
  b'singleAchievements', b'falloutSingleWolf', b'p', b'B', 1),
 (
  b'singleAchievements', b'falloutPackOfWolfs', b'p', b'B', 1),
 (
  b'singleAchievements', b'falloutSteelHunter', b'p', b'B', 1),
 (
  b'singleAchievements', b'falloutAlwaysInLine', b'p', b'B', 1),
 (
  b'singleAchievements', b'moonSphere', b'p', b'B', 1),
 (
  b'singleAchievements', b'markIProtector', b'p', b'B', 1),
 (
  b'singleAchievements', b'markIBaseProtector', b'p', b'B', 1),
 (
  b'singleAchievements', b'xmasTreeBronze', b'p', b'B', 1),
 (
  b'singleAchievements', b'xmasTreeSilver', b'p', b'B', 1),
 (
  b'singleAchievements', b'xmasTreeGold', b'p', b'B', 1),
 (
  b'singleAchievements', b'HE17A1', b'p', b'B', 1),
 (
  b'singleAchievements', b'HE17A2', b'p', b'B', 1),
 (
  b'singleAchievements', b'HE17A3', b'p', b'B', 1),
 (
  b'singleAchievements', b'NY18A1', b'p', b'B', 1),
 (
  b'singleAchievements', b'NY18A2', b'p', b'B', 1),
 (
  b'singleAchievements', b'NY18A3', b'p', b'B', 1),
 (
  b'singleAchievements', b'medalKursk', b'p', b'B', 1),
 (
  b'singleAchievements', b'streamersEventUsha', b'p', b'B', 1),
 (
  b'singleAchievements', b'streamersEventJove', b'p', b'B', 1),
 (
  b'singleAchievements', b'streamersEventAmway921', b'p', b'B', 1),
 (
  b'singleAchievements', b'streamersEventLeBwA', b'p', b'B', 1),
 (
  b'singleAchievements', b'DdaymarathonMedal', b'p', b'B', 1),
 (
  b'singleAchievements', b'twitchPrime', b'p', b'B', 1),
 (
  b'singleAchievements', b'twitchPrime2', b'p', b'B', 1),
 (
  b'singleAchievements', b'twitchPrime3', b'p', b'B', 1),
 (
  b'singleAchievements', b'twitchPrime4', b'p', b'B', 1),
 (
  b'achievements', b'beasthunter', b'p', b'H', 60001),
 (
  b'achievements', b'sinai', b'p', b'H', 60001),
 (
  b'achievements', b'mousebane', b'p', b'H', 60001),
 (
  b'achievements', b'raider', b'p', b'H', 60001),
 (
  b'achievements', b'kamikaze', b'p', b'H', 60001),
 (
  b'achievements', b'bombardier', b'p', b'H', 60001),
 (
  b'achievements', b'huntsman', b'p', b'H', 60001),
 (
  b'achievements', b'alaric', b'p', b'H', 60001),
 (
  b'achievements', b'sturdy', b'p', b'H', 60001),
 (
  b'achievements', b'ironMan', b'p', b'H', 60001),
 (
  b'achievements', b'luckyDevil', b'p', b'H', 60001),
 (
  b'achievements', b'pattonValley', b'p', b'H', 60001),
 (
  b'achievements', b'lumberjack', b'p', b'H', 60001),
 (
  b'achievements', b'testartilleryman', b'p', b'H', 60001),
 (
  b'achievements', b'EFC2016Goleador', b'p', b'H', 60001),
 (
  b'achievements', b'markIBomberman', b'p', b'H', 60001),
 (
  b'achievements', b'markIRepairer', b'p', b'H', 60001),
 (
  b'achievements', b'markI100Years', b'p', b'B', 4),
 (
  b'achievements', b'tankExpertStrg', b'p', b'H', 65535),
 (
  b'achievements', b'tankExpert', b'b', b'tankExpertStrg', 0),
 (
  b'achievements', b'tankExpert0', b'b', b'tankExpertStrg', 1),
 (
  b'achievements', b'tankExpert1', b'b', b'tankExpertStrg', 2),
 (
  b'achievements', b'tankExpert2', b'b', b'tankExpertStrg', 3),
 (
  b'achievements', b'tankExpert3', b'b', b'tankExpertStrg', 4),
 (
  b'achievements', b'tankExpert4', b'b', b'tankExpertStrg', 5),
 (
  b'achievements', b'tankExpert5', b'b', b'tankExpertStrg', 6),
 (
  b'achievements', b'tankExpert6', b'b', b'tankExpertStrg', 7),
 (
  b'achievements', b'tankExpert7', b'b', b'tankExpertStrg', 8),
 (
  b'achievements', b'tankExpert8', b'b', b'tankExpertStrg', 9),
 (
  b'achievements', b'tankExpert9', b'b', b'tankExpertStrg', 10),
 (
  b'achievements', b'tankExpert10', b'b', b'tankExpertStrg', 11),
 (
  b'achievements', b'tankExpert11', b'b', b'tankExpertStrg', 12),
 (
  b'achievements', b'tankExpert12', b'b', b'tankExpertStrg', 13),
 (
  b'achievements', b'tankExpert13', b'b', b'tankExpertStrg', 14),
 (
  b'achievements', b'tankExpert14', b'b', b'tankExpertStrg', 15),
 (
  b'achievements', b'mechanicEngineerStrg', b'p', b'H', 65535),
 (
  b'achievements', b'mechanicEngineer', b'b', b'mechanicEngineerStrg', 0),
 (
  b'achievements', b'mechanicEngineer0', b'b', b'mechanicEngineerStrg', 1),
 (
  b'achievements', b'mechanicEngineer1', b'b', b'mechanicEngineerStrg', 2),
 (
  b'achievements', b'mechanicEngineer2', b'b', b'mechanicEngineerStrg', 3),
 (
  b'achievements', b'mechanicEngineer3', b'b', b'mechanicEngineerStrg', 4),
 (
  b'achievements', b'mechanicEngineer4', b'b', b'mechanicEngineerStrg', 5),
 (
  b'achievements', b'mechanicEngineer5', b'b', b'mechanicEngineerStrg', 6),
 (
  b'achievements', b'mechanicEngineer6', b'b', b'mechanicEngineerStrg', 7),
 (
  b'achievements', b'mechanicEngineer7', b'b', b'mechanicEngineerStrg', 8),
 (
  b'achievements', b'mechanicEngineer8', b'b', b'mechanicEngineerStrg', 9),
 (
  b'achievements', b'mechanicEngineer9', b'b', b'mechanicEngineerStrg', 10),
 (
  b'achievements', b'mechanicEngineer10', b'b', b'mechanicEngineerStrg', 11),
 (
  b'achievements', b'mechanicEngineer11', b'b', b'mechanicEngineerStrg', 12),
 (
  b'achievements', b'mechanicEngineer12', b'b', b'mechanicEngineerStrg', 13),
 (
  b'achievements', b'mechanicEngineer13', b'b', b'mechanicEngineerStrg', 14),
 (
  b'achievements', b'mechanicEngineer14', b'b', b'mechanicEngineerStrg', 15),
 (
  b'singleAchievements', b'battleCitizen', b'p', b'B', 1),
 (
  b'achievements', b'medalMonolith', b'p', b'H', 60001),
 (
  b'achievements', b'medalAntiSpgFire', b'p', b'H', 60001),
 (
  b'achievements', b'medalGore', b'p', b'H', 60001),
 (
  b'achievements', b'medalCoolBlood', b'p', b'H', 60001),
 (
  b'achievements', b'medalStark', b'p', b'H', 60001),
 (
  b'achievements', b'impenetrable', b'p', b'H', 60001),
 (
  b'achievements', b'reliableComradeSeries', b'p', b'H', 60001),
 (
  b'achievements', b'reliableComrade', b'p', b'H', 60001),
 (
  b'achievements', b'maxAimerSeries', b'p', b'B', 201),
 (
  b'achievements', b'shootToKill', b'p', b'H', 60001),
 (
  b'achievements', b'fighter', b'p', b'H', 60001),
 (
  b'achievements', b'duelist', b'p', b'H', 60001),
 (
  b'achievements', b'demolition', b'p', b'H', 60001),
 (
  b'achievements', b'arsonist', b'p', b'H', 60001),
 (
  b'achievements', b'bonecrusher', b'p', b'H', 60001),
 (
  b'achievements', b'charmed', b'p', b'H', 60001),
 (
  b'achievements', b'even', b'p', b'H', 60001),
 (
  b'achievements', b'readyForBattleLT', b'p', b'B', 4),
 (
  b'achievements', b'readyForBattleMT', b'p', b'B', 4),
 (
  b'achievements', b'readyForBattleHT', b'p', b'B', 4),
 (
  b'achievements', b'readyForBattleSPG', b'p', b'B', 4),
 (
  b'achievements', b'readyForBattleATSPG', b'p', b'B', 4),
 (
  b'achievements', b'readyForBattleALL', b'p', b'B', 4),
 (
  b'achievements', b'tankwomenProgress', b'p', b'B', 5),
 (
  b'achievements', b'readyForBattleAllianceUSSR', b'p', b'B', 4),
 (
  b'achievements', b'readyForBattleAllianceGermany', b'p', b'B', 4),
 (
  b'achievements', b'readyForBattleAllianceUSA', b'p', b'B', 4),
 (
  b'achievements', b'readyForBattleAllianceFrance', b'p', b'B', 4),
 (
  b'singleAchievements', b'newMeritPM2', b'p', b'B', 1),
 (
  b'compensation', b'gold', b'p', b'I', 4000000001L),
 (
  b'achievements7x7', b'wolfAmongSheep', b'p', b'H', 60001),
 (
  b'achievements7x7', b'wolfAmongSheepMedal', b'p', b'H', 60001),
 (
  b'achievements7x7', b'geniusForWar', b'p', b'H', 60001),
 (
  b'achievements7x7', b'geniusForWarMedal', b'p', b'H', 60001),
 (
  b'achievements7x7', b'kingOfTheHill', b'p', b'H', 60001),
 (
  b'achievements7x7', b'tacticalBreakthroughSeries', b'p', b'H', 60001),
 (
  b'achievements7x7', b'maxTacticalBreakthroughSeries', b'p', b'H', 60001),
 (
  b'achievements7x7', b'armoredFist', b'p', b'H', 60001),
 (
  b'singleAchievements', b'tacticalBreakthrough', b'p', b'B', 1),
 (
  b'achievements7x7', b'godOfWar', b'p', b'H', 60001),
 (
  b'achievements7x7', b'fightingReconnaissance', b'p', b'H', 60001),
 (
  b'achievements7x7', b'fightingReconnaissanceMedal', b'p', b'H', 60001),
 (
  b'achievements7x7', b'willToWinSpirit', b'p', b'H', 60001),
 (
  b'achievements7x7', b'crucialShot', b'p', b'H', 60001),
 (
  b'achievements7x7', b'crucialShotMedal', b'p', b'H', 60001),
 (
  b'achievements7x7', b'forTacticalOperations', b'p', b'B', 4),
 (
  b'achievements7x7', b'promisingFighter', b'p', b'H', 60001),
 (
  b'achievements7x7', b'promisingFighterMedal', b'p', b'H', 60001),
 (
  b'achievements7x7', b'heavyFire', b'p', b'H', 60001),
 (
  b'achievements7x7', b'heavyFireMedal', b'p', b'H', 60001),
 (
  b'achievements7x7', b'ranger', b'p', b'H', 60001),
 (
  b'achievements7x7', b'rangerMedal', b'p', b'H', 60001),
 (
  b'achievements7x7', b'fireAndSteel', b'p', b'H', 60001),
 (
  b'achievements7x7', b'fireAndSteelMedal', b'p', b'H', 60001),
 (
  b'achievements7x7', b'pyromaniac', b'p', b'H', 60001),
 (
  b'achievements7x7', b'pyromaniacMedal', b'p', b'H', 60001),
 (
  b'achievements7x7', b'noMansLand', b'p', b'H', 60001),
 (
  b'achievements7x7', b'guerrilla', b'p', b'H', 60001),
 (
  b'achievements7x7', b'guerrillaMedal', b'p', b'H', 60001),
 (
  b'achievements7x7', b'infiltrator', b'p', b'H', 60001),
 (
  b'achievements7x7', b'infiltratorMedal', b'p', b'H', 60001),
 (
  b'achievements7x7', b'sentinel', b'p', b'H', 60001),
 (
  b'achievements7x7', b'sentinelMedal', b'p', b'H', 60001),
 (
  b'achievements7x7', b'prematureDetonation', b'p', b'H', 60001),
 (
  b'achievements7x7', b'prematureDetonationMedal', b'p', b'H', 60001),
 (
  b'achievements7x7', b'bruteForce', b'p', b'H', 60001),
 (
  b'achievements7x7', b'bruteForceMedal', b'p', b'H', 60001),
 (
  b'achievements7x7', b'awardCount', b'p', b'I', 4000000001L),
 (
  b'achievements7x7', b'battleTested', b'p', b'B', 4),
 (
  b'historicalAchievements', b'guardsman', b'p', b'B', 4),
 (
  b'historicalAchievements', b'makerOfHistory', b'p', b'B', 4),
 (
  b'historicalAchievements', b'bothSidesWins', b'p', b'H', 60001),
 (
  b'historicalAchievements', b'weakVehiclesWins', b'p', b'H', 60001),
 (
  b'uniqueAchievements', b'histBattle1_battlefield', b'bs'),
 (
  b'uniqueAchievements', b'histBattle1_historyLessons', b'bs'),
 (
  b'uniqueAchievements', b'histBattle2_battlefield', b'bs'),
 (
  b'uniqueAchievements', b'histBattle2_historyLessons', b'bs'),
 (
  b'uniqueAchievements', b'histBattle3_battlefield', b'bs'),
 (
  b'uniqueAchievements', b'histBattle3_historyLessons', b'bs'),
 (
  b'uniqueAchievements', b'histBattle4_battlefield', b'bs'),
 (
  b'uniqueAchievements', b'histBattle4_historyLessons', b'bs'),
 (
  b'uniqueAchievements', b'histBattle5_battlefield', b'bs'),
 (
  b'uniqueAchievements', b'histBattle5_historyLessons', b'bs'),
 (
  b'uniqueAchievements', b'histBattle6_battlefield', b'bs'),
 (
  b'uniqueAchievements', b'histBattle6_historyLessons', b'bs'),
 (
  b'achievements', b'citadel', b'p', b'B', 4),
 (
  b'fortAchievements', b'conqueror', b'p', b'B', 4),
 (
  b'fortAchievements', b'fireAndSword', b'p', b'B', 4),
 (
  b'fortAchievements', b'crusher', b'p', b'H', 60001),
 (
  b'fortAchievements', b'counterblow', b'p', b'H', 60001),
 (
  b'fortAchievements', b'kampfer', b'p', b'B', 4),
 (
  b'fortAchievements', b'soldierOfFortune', b'p', b'B', 4),
 (
  b'clanAchievements', b'medalRotmistrov', b'p', b'B', 4),
 (
  b'clubBattles', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'clubBattles', b'wins', b'p', b'I', 4000000001L),
 (
  b'clubBattles', b'losses', b'p', b'I', 4000000001L),
 (
  b'clubBattles', b'killedVehicles', b'p', b'I', 4000000001L),
 (
  b'clubBattles', b'lostVehicles', b'p', b'I', 4000000001L),
 (
  b'clubBattles', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'clubBattles', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'clubBattles', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'clubBattles', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'clubBattles', b'battlesCountInAttack', b'p', b'I', 4000000001L),
 (
  b'clubBattles', b'damageDealtInAttack', b'p', b'I', 4000000001L),
 (
  b'clubBattles', b'damageDealtInDefence', b'p', b'I', 4000000001L),
 (
  b'achievementsRated7x7', b'tacticalAdvantage', b'p', b'H', 60001),
 (
  b'achievementsRated7x7', b'tacticalSkill', b'p', b'H', 60001),
 (
  b'achievementsRated7x7', b'secretOperations', b'p', b'H', 60001),
 (
  b'achievementsRated7x7', b'victoryMarchClubDBID', b'p', b'q', 9223372036854775807L),
 (
  b'achievementsRated7x7', b'victoryMarchSeries', b'p', b'H', 60001),
 (
  b'achievementsRated7x7', b'maxVictoryMarchSeries', b'p', b'H', 60001),
 (
  b'achievementsRated7x7', b'strategicOperations', b'p', b'H', 60001),
 (
  b'singleAchievementsRated7x7', b'victoryMarch', b'p', b'B', 1),
 (
  b'globalMapCommon', b'xp', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'wins', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'losses', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'frags', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'frags8p', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'shots', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'directHits', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'spotted', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'piercings', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'xpBefore8_9', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'battlesCountBefore8_9', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'battlesCountBefore9_0', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'globalMapCommon', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'xp', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'wins', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'losses', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'frags', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'frags8p', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'shots', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'directHits', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'spotted', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'piercings', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'xpBefore8_9', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'battlesCountBefore8_9', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'battlesCountBefore9_0', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'globalMapMiddle', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'xp', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'wins', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'losses', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'frags', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'frags8p', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'shots', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'directHits', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'spotted', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'piercings', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'xpBefore8_9', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'battlesCountBefore8_9', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'battlesCountBefore9_0', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'globalMapChampion', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'xp', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'wins', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'losses', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'frags', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'frags8p', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'shots', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'directHits', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'spotted', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'piercings', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'xpBefore8_9', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'battlesCountBefore8_9', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'battlesCountBefore9_0', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'globalMapAbsolute', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'maxGlobalMapCommon', b'maxXP', b'p', b'H', 60001),
 (
  b'maxGlobalMapCommon', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxGlobalMapCommon', b'maxFrags', b'p', b'B', 201),
 (
  b'maxGlobalMapCommon', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxGlobalMapCommon', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxGlobalMapCommon', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'maxGlobalMapMiddle', b'maxXP', b'p', b'H', 60001),
 (
  b'maxGlobalMapMiddle', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxGlobalMapMiddle', b'maxFrags', b'p', b'B', 201),
 (
  b'maxGlobalMapMiddle', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxGlobalMapMiddle', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxGlobalMapMiddle', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'maxGlobalMapChampion', b'maxXP', b'p', b'H', 60001),
 (
  b'maxGlobalMapChampion', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxGlobalMapChampion', b'maxFrags', b'p', b'B', 201),
 (
  b'maxGlobalMapChampion', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxGlobalMapChampion', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxGlobalMapChampion', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'maxGlobalMapAbsolute', b'maxXP', b'p', b'H', 60001),
 (
  b'maxGlobalMapAbsolute', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxGlobalMapAbsolute', b'maxFrags', b'p', b'B', 201),
 (
  b'maxGlobalMapAbsolute', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxGlobalMapAbsolute', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxGlobalMapAbsolute', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'falloutAchievements', b'shoulderToShoulder', b'p', b'H', 60001),
 (
  b'falloutAchievements', b'aloneInTheField', b'p', b'H', 60001),
 (
  b'falloutAchievements', b'fallenFlags', b'p', b'H', 60001),
 (
  b'falloutAchievements', b'effectiveSupport', b'p', b'H', 60001),
 (
  b'falloutAchievements', b'falloutDieHard', b'p', b'H', 60001),
 (
  b'falloutAchievements', b'stormLord', b'p', b'H', 60001),
 (
  b'falloutAchievements', b'winnerLaurels', b'p', b'H', 60001),
 (
  b'falloutAchievements', b'predator', b'p', b'H', 60001),
 (
  b'falloutAchievements', b'unreachable', b'p', b'H', 60001),
 (
  b'falloutAchievements', b'champion', b'p', b'H', 60001),
 (
  b'falloutAchievements', b'bannerman', b'p', b'H', 60001),
 (
  b'falloutAchievements', b'deleted', b'p', b'H', 60001),
 (
  b'ranked', b'xp', b'p', b'I', 4000000001L),
 (
  b'ranked', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'ranked', b'wins', b'p', b'I', 4000000001L),
 (
  b'ranked', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'ranked', b'losses', b'p', b'I', 4000000001L),
 (
  b'ranked', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'ranked', b'frags', b'p', b'I', 4000000001L),
 (
  b'ranked', b'frags8p', b'p', b'I', 4000000001L),
 (
  b'ranked', b'shots', b'p', b'I', 4000000001L),
 (
  b'ranked', b'directHits', b'p', b'I', 4000000001L),
 (
  b'ranked', b'spotted', b'p', b'I', 4000000001L),
 (
  b'ranked', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'ranked', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'ranked', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'ranked', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'ranked', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'ranked', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'ranked', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'ranked', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'ranked', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'ranked', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'ranked', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'ranked', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'ranked', b'piercings', b'p', b'I', 4000000001L),
 (
  b'ranked', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'ranked', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'ranked', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'ranked', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'ranked', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'ranked', b'playedBonusBattles', b'p', b'I', 4000000001L),
 (
  b'maxRanked', b'maxXP', b'p', b'H', 60001),
 (
  b'maxRanked', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxRanked', b'maxFrags', b'p', b'B', 201),
 (
  b'maxRanked', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxRanked', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxRanked', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'rankedSeason1', b'xp', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'wins', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'losses', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'frags', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'frags8p', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'shots', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'directHits', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'spotted', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'piercings', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'rankedSeason1', b'playedBonusBattles', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'xp', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'wins', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'losses', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'frags', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'frags8p', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'shots', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'directHits', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'spotted', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'piercings', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'rankedSeason2', b'playedBonusBattles', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'xp', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'wins', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'losses', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'frags', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'frags8p', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'shots', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'directHits', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'spotted', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'piercings', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'rankedSeason3', b'playedBonusBattles', b'p', b'I', 4000000001L),
 (
  b'singleAchievements', b'rankedBattlesPioneer', b'p', b'B', 1),
 (
  b'singleAchievements', b'rankedBattlesHero', b'p', b'B', 1),
 (
  b'singleAchievements', b'rankedBattlesSeasonOne', b'p', b'B', 1),
 (
  b'achievements', b'rankedBattlesHeroProgress', b'p', b'H', 60001),
 (
  b'a30x30', b'xp', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'wins', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'losses', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'frags', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'frags8p', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'shots', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'directHits', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'spotted', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'piercings', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'a30x30', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'max30x30', b'maxXP', b'p', b'H', 60001),
 (
  b'max30x30', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'max30x30', b'maxFrags', b'p', b'B', 201),
 (
  b'max30x30', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'max30x30', b'maxDamage', b'p', b'H', 60001),
 (
  b'max30x30', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'epicBattle', b'xp', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'wins', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'losses', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'frags', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'frags8p', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'shots', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'directHits', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'spotted', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'piercings', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'epicBattle', b'deathCount', b'p', b'I', 4000000001L),
 (
  b'maxEpicBattle', b'maxXP', b'p', b'H', 60001),
 (
  b'maxEpicBattle', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxEpicBattle', b'maxFrags', b'p', b'B', 201),
 (
  b'maxEpicBattle', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxEpicBattle', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxEpicBattle', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'epicBattleAchievements', b'occupyingForce', b'p', b'H', 60001),
 (
  b'epicBattleAchievements', b'ironShield', b'p', b'H', 60001),
 (
  b'epicBattleAchievements', b'generalOfTheArmy', b'p', b'H', 60001),
 (
  b'epicBattleAchievements', b'supremeGun', b'p', b'H', 60001),
 (
  b'epicBattleAchievements', b'smallArmy', b'p', b'H', 60001),
 (
  b'epicBattleAchievements', b'frontlineMedal', b'p', b'B', 1),
 (
  b'singleAchievements', b'FE18Universal', b'p', b'B', 1),
 (
  b'singleAchievements', b'FE18Collection1', b'p', b'B', 1),
 (
  b'singleAchievements', b'FE18Collection2', b'p', b'B', 1),
 (
  b'singleAchievements', b'FE18Collection3', b'p', b'B', 1),
 (
  b'singleAchievements', b'FE18OpenRegistration', b'p', b'B', 1),
 (
  b'singleAchievements', b'FE18OpenPlayOff', b'p', b'B', 1),
 (
  b'singleAchievements', b'FE18OpenFinalStage', b'p', b'B', 1),
 (
  b'singleAchievements', b'FE18OpenFirstPlace', b'p', b'B', 1),
 (
  b'achievements', b'FE18ClosedStage', b'p', b'B', 4),
 (
  b'achievements', b'FE18SoloStriker', b'p', b'B', 4),
 (
  b'achievements', b'FE18SoloMidfielder', b'p', b'B', 4),
 (
  b'achievements', b'FE18SoloDefender', b'p', b'B', 4),
 (
  b'achievements', b'superTesterVeteran', b'p', b'B', 4),
 (
  b'achievements', b'superTesterVeteranCross', b'p', b'B', 4),
 (
  b'singleAchievements', b'alphaTester', b'p', b'B', 1),
 (
  b'singleAchievements', b'betaTester', b'p', b'B', 1),
 (
  b'singleAchievements', b'16YearsOfService', b'p', b'B', 1),
 (
  b'singleAchievements', b'15YearsOfService', b'p', b'B', 1),
 (
  b'singleAchievements', b'14YearsOfService', b'p', b'B', 1),
 (
  b'singleAchievements', b'13YearsOfService', b'p', b'B', 1),
 (
  b'singleAchievements', b'12YearsOfService', b'p', b'B', 1),
 (
  b'singleAchievements', b'11YearsOfService', b'p', b'B', 1),
 (
  b'singleAchievements', b'10YearsOfService', b'p', b'B', 1),
 (
  b'singleAchievements', b'09YearsOfService', b'p', b'B', 1),
 (
  b'singleAchievements', b'08YearsOfService', b'p', b'B', 1),
 (
  b'singleAchievements', b'07YearsOfService', b'p', b'B', 1),
 (
  b'singleAchievements', b'06YearsOfService', b'p', b'B', 1),
 (
  b'singleAchievements', b'05YearsOfService', b'p', b'B', 1),
 (
  b'singleAchievements', b'04YearsOfService', b'p', b'B', 1),
 (
  b'singleAchievements', b'03YearsOfService', b'p', b'B', 1),
 (
  b'singleAchievements', b'02YearsOfService', b'p', b'B', 1),
 (
  b'singleAchievements', b'01YearsOfService', b'p', b'B', 1),
 (
  b'singleAchievements', b'wot15thAnniversary', b'p', b'B', 1),
 (
  b'singleAchievements', b'wot15thAnniversaryElite', b'p', b'B', 1),
 (
  b'singleAchievements', b'betaTester_cn', b'p', b'B', 1),
 (
  b'singleAchievements', b'NY19A1', b'p', b'B', 1),
 (
  b'singleAchievements', b'NY19A2', b'p', b'B', 1),
 (
  b'singleAchievements', b'NY19A3', b'p', b'B', 1),
 (
  b'achievements', b'RP2018firstmed', b'p', b'B', 201),
 (
  b'achievements', b'RP2018secondmed', b'p', b'B', 201),
 (
  b'achievements', b'RP2018thirdmed', b'p', b'B', 201),
 (
  b'achievements', b'RP2018sergeant', b'p', b'B', 4),
 (
  b'achievements', b'RP2018sergeantCounter', b'p', b'H', 65535),
 (
  b'singleAchievements', b'epicBattle1', b'p', b'B', 1),
 (
  b'singleAchievements', b'epicBattle2', b'p', b'B', 1),
 (
  b'singleAchievements', b'epicBattle3', b'p', b'B', 1),
 (
  b'singleAchievements', b'epicBattle4', b'p', b'B', 1),
 (
  b'singleAchievements', b'se12019Medal', b'p', b'B', 1),
 (
  b'singleAchievements', b'se2020Medal', b'p', b'B', 1),
 (
  b'maxRankedSeason1', b'maxXP', b'p', b'H', 60001),
 (
  b'maxRankedSeason1', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxRankedSeason1', b'maxFrags', b'p', b'B', 201),
 (
  b'maxRankedSeason1', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxRankedSeason1', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxRankedSeason1', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'maxRankedSeason2', b'maxXP', b'p', b'H', 60001),
 (
  b'maxRankedSeason2', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxRankedSeason2', b'maxFrags', b'p', b'B', 201),
 (
  b'maxRankedSeason2', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxRankedSeason2', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxRankedSeason2', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'maxRankedSeason3', b'maxXP', b'p', b'H', 60001),
 (
  b'maxRankedSeason3', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxRankedSeason3', b'maxFrags', b'p', b'B', 201),
 (
  b'maxRankedSeason3', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxRankedSeason3', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxRankedSeason3', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'rankedArchive', b'xp', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'wins', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'losses', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'frags', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'frags8p', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'shots', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'directHits', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'spotted', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'piercings', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'rankedArchive', b'playedBonusBattles', b'p', b'I', 4000000001L),
 (
  b'maxRankedArchive', b'maxXP', b'p', b'H', 60001),
 (
  b'maxRankedArchive', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxRankedArchive', b'maxFrags', b'p', b'B', 201),
 (
  b'maxRankedArchive', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxRankedArchive', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxRankedArchive', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'singleAchievements', b'Fest19Offspring', b'p', b'B', 1),
 (
  b'singleAchievements', b'Fest19Racer', b'p', b'B', 1),
 (
  b'singleAchievements', b'Fest19Collection1', b'p', b'B', 1),
 (
  b'singleAchievements', b'Fest19Collection2', b'p', b'B', 1),
 (
  b'singleAchievements', b'Fest19Collection3', b'p', b'B', 1),
 (
  b'achievements', b'BR2019Top1Solo', b'p', b'I', 4294967295L),
 (
  b'achievements', b'BR2019Top1Squad', b'p', b'I', 4294967295L),
 (
  b'singleAchievements', b'BR2019Title25', b'p', b'B', 1),
 (
  b'singleAchievements', b'BR2019Title15', b'p', b'B', 1),
 (
  b'singleAchievements', b'BR2019Title5', b'p', b'B', 1),
 (
  b'singleAchievements', b'october19', b'p', b'B', 1),
 (
  b'singleAchievements', b'november19', b'p', b'B', 1),
 (
  b'singleAchievements', b'december19', b'p', b'B', 1),
 (
  b'singleAchievements', b'january20', b'p', b'B', 1),
 (
  b'singleAchievements', b'february20', b'p', b'B', 1),
 (
  b'singleAchievements', b'march20', b'p', b'B', 1),
 (
  b'singleAchievements', b'june20', b'p', b'B', 1),
 (
  b'singleAchievements', b'september20', b'p', b'B', 1),
 (
  b'singleAchievements', b'october20', b'p', b'B', 1),
 (
  b'singleAchievements', b'january21', b'p', b'B', 1),
 (
  b'singleAchievements', b'february21', b'p', b'B', 1),
 (
  b'singleAchievements', b'march21', b'p', b'B', 1),
 (
  b'singleAchievements', b'april21', b'p', b'B', 1),
 (
  b'singleAchievements', b'may21', b'p', b'B', 1),
 (
  b'singleAchievements', b'june21', b'p', b'B', 1),
 (
  b'singleAchievements', b'july21', b'p', b'B', 1),
 (
  b'singleAchievements', b'august21', b'p', b'B', 1),
 (
  b'singleAchievements', b'september21', b'p', b'B', 1),
 (
  b'singleAchievements', b'october21', b'p', b'B', 1),
 (
  b'singleAchievements', b'november21', b'p', b'B', 1),
 (
  b'singleAchievements', b'december21', b'p', b'B', 1),
 (
  b'singleAchievements', b'june22', b'p', b'B', 1),
 (
  b'singleAchievements', b'july22', b'p', b'B', 1),
 (
  b'singleAchievements', b'august22', b'p', b'B', 1),
 (
  b'singleAchievements', b'september22', b'p', b'B', 1),
 (
  b'singleAchievements', b'october22', b'p', b'B', 1),
 (
  b'singleAchievements', b'november22', b'p', b'B', 1),
 (
  b'singleAchievements', b'december22', b'p', b'B', 1),
 (
  b'singleAchievements', b'january23', b'p', b'B', 1),
 (
  b'singleAchievements', b'february23', b'p', b'B', 1),
 (
  b'singleAchievements', b'march23', b'p', b'B', 1),
 (
  b'singleAchievements', b'april23', b'p', b'B', 1),
 (
  b'singleAchievements', b'may23', b'p', b'B', 1),
 (
  b'singleAchievements', b'june23', b'p', b'B', 1),
 (
  b'singleAchievements', b'july23', b'p', b'B', 1),
 (
  b'singleAchievements', b'august23', b'p', b'B', 1),
 (
  b'singleAchievements', b'september23', b'p', b'B', 1),
 (
  b'singleAchievements', b'december23', b'p', b'B', 1),
 (
  b'singleAchievements', b'january24', b'p', b'B', 1),
 (
  b'singleAchievements', b'february24', b'p', b'B', 1),
 (
  b'singleAchievements', b'march24', b'p', b'B', 1),
 (
  b'singleAchievements', b'prime_gaming_reserved_18', b'p', b'B', 1),
 (
  b'singleAchievements', b'prime_gaming_reserved_19', b'p', b'B', 1),
 (
  b'singleAchievements', b'prime_gaming_reserved_20', b'p', b'B', 1),
 (
  b'singleAchievements', b'prime_gaming_reserved_21', b'p', b'B', 1),
 (
  b'singleAchievements', b'prime_gaming_reserved_22', b'p', b'B', 1),
 (
  b'singleAchievements', b'prime_gaming_reserved_23', b'p', b'B', 1),
 (
  b'singleAchievements', b'prime_gaming_reserved_24', b'p', b'B', 1),
 (
  b'singleAchievements', b'hw2019Medal', b'p', b'B', 1),
 (
  b'singleAchievements', b'hw2019Medal1', b'p', b'B', 1),
 (
  b'singleAchievements', b'hw2019Medal2', b'p', b'B', 1),
 (
  b'singleAchievements', b'hw2019Medal3', b'p', b'B', 1),
 (
  b'singleAchievements', b'hw2021Medal1', b'p', b'B', 1),
 (
  b'singleAchievements', b'hw2021Medal2', b'p', b'B', 1),
 (
  b'racing2019Achievements', b'successfulFinish', b'p', b'H', 60001),
 (
  b'racing2019Achievements', b'invader', b'p', b'H', 60001),
 (
  b'racing2019Achievements', b'shooter', b'p', b'H', 60001),
 (
  b'racing2019Achievements', b'alwaysFirst', b'p', b'H', 60001),
 (
  b'racing2019Achievements', b'winnerShooter', b'p', b'H', 60001),
 (
  b'racing2019Achievements', b'winnerSniper', b'p', b'H', 60001),
 (
  b'singleAchievements', b'NY20A1', b'p', b'B', 1),
 (
  b'singleAchievements', b'NY20A2', b'p', b'B', 1),
 (
  b'singleAchievements', b'NY20A3', b'p', b'B', 1),
 (
  b'singleAchievements', b'medalBobLebwa', b'p', b'B', 1),
 (
  b'singleAchievements', b'medalBobYusha', b'p', b'B', 1),
 (
  b'singleAchievements', b'medalBobAmway921', b'p', b'B', 1),
 (
  b'singleAchievements', b'medalBobKorbenDallas', b'p', b'B', 1),
 (
  b'singleAchievements', b'medalBobMailand', b'p', b'B', 1),
 (
  b'singleAchievements', b'medalBobSkill4ltu', b'p', b'B', 1),
 (
  b'singleAchievements', b'medalBobDezgamez', b'p', b'B', 1),
 (
  b'singleAchievements', b'medalBobAwesomeEpicGuys', b'p', b'B', 1),
 (
  b'singleAchievements', b'medalBobTigers', b'p', b'B', 1),
 (
  b'singleAchievements', b'medalBobDragons', b'p', b'B', 1),
 (
  b'achievements', b'rankedDivisionFighter', b'p', b'B', 4),
 (
  b'achievements', b'rankedStayingPower', b'p', b'B', 4),
 (
  b'achievements', b'rankedDivisionCounter', b'p', b'I', 4294967295L),
 (
  b'achievements', b'rankedStayingCounter', b'p', b'I', 4294967295L),
 (
  b'achievements', b'collectorVehicleStrg', b'p', b'H', 65535),
 (
  b'achievements', b'collectorVehicle', b'b', b'collectorVehicleStrg', 0),
 (
  b'achievements', b'collectorVehicle0', b'b', b'collectorVehicleStrg', 1),
 (
  b'achievements', b'collectorVehicle1', b'b', b'collectorVehicleStrg', 2),
 (
  b'achievements', b'collectorVehicle2', b'b', b'collectorVehicleStrg', 3),
 (
  b'achievements', b'collectorVehicle3', b'b', b'collectorVehicleStrg', 4),
 (
  b'achievements', b'collectorVehicle4', b'b', b'collectorVehicleStrg', 5),
 (
  b'achievements', b'collectorVehicle5', b'b', b'collectorVehicleStrg', 6),
 (
  b'achievements', b'collectorVehicle6', b'b', b'collectorVehicleStrg', 7),
 (
  b'achievements', b'collectorVehicle7', b'b', b'collectorVehicleStrg', 8),
 (
  b'achievements', b'collectorVehicle8', b'b', b'collectorVehicleStrg', 9),
 (
  b'achievements', b'collectorVehicle9', b'b', b'collectorVehicleStrg', 10),
 (
  b'achievements', b'collectorVehicle10', b'b', b'collectorVehicleStrg', 11),
 (
  b'achievements', b'collectorVehicle11', b'b', b'collectorVehicleStrg', 12),
 (
  b'achievements', b'collectorVehicle12', b'b', b'collectorVehicleStrg', 13),
 (
  b'achievements', b'collectorVehicle13', b'b', b'collectorVehicleStrg', 14),
 (
  b'achievements', b'collectorVehicle14', b'b', b'collectorVehicleStrg', 15),
 (
  b'singleAchievements', b'bootcampMedal', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_1', b'p', b'B', 1),
 (
  b'singleAchievements', b'TenYearsCountdownParticipation', b'p', b'B', 1),
 (
  b'achievements', b'TenYearsCountdownStageMedal', b'p', b'B', 5),
 (
  b'singleAchievements', b'BattlePassCommonPr_2', b'p', b'B', 1),
 (
  b'singleAchievements', b'TenYearsCountdownSPGEventMedal', b'p', b'B', 1),
 (
  b'achievements', b'wtHunterWins', b'p', b'I', 4294967295L),
 (
  b'achievements', b'wtBossWins', b'p', b'I', 4294967295L),
 (
  b'achievements', b'wtSpecBossDefeat', b'p', b'I', 4294967295L),
 (
  b'singleAchievements', b'TenYearsCountdownBrawlMedal', b'p', b'B', 1),
 (
  b'singleAchievements', b'dedicationMedal1', b'p', b'B', 1),
 (
  b'singleAchievements', b'dedicationMedal2', b'p', b'B', 1),
 (
  b'singleAchievements', b'dedicationMedal3', b'p', b'B', 1),
 (
  b'singleAchievements', b'dedicationMedal4', b'p', b'B', 1),
 (
  b'singleAchievements', b'BigAnniversaryMedal_CN', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_3', b'p', b'B', 1),
 (
  b'singleAchievements', b'NY21_AtmsphrLevel', b'p', b'B', 1),
 (
  b'singleAchievements', b'NY21_CelebChallenge', b'p', b'B', 1),
 (
  b'singleAchievements', b'bob2021Lebwa_ru', b'p', b'B', 1),
 (
  b'singleAchievements', b'bob2021Yusha_ru', b'p', b'B', 1),
 (
  b'singleAchievements', b'bob2021Amway921_ru', b'p', b'B', 1),
 (
  b'singleAchievements', b'bob2021KorbenDallas_ru', b'p', b'B', 1),
 (
  b'singleAchievements', b'bob2021NearYou_ru', b'p', b'B', 1),
 (
  b'singleAchievements', b'bob2021EvilGranny_ru', b'p', b'B', 1),
 (
  b'singleAchievements', b'bob2021Vspishka_ru', b'p', b'B', 1),
 (
  b'singleAchievements', b'bob2021Inspirer_ru', b'p', b'B', 1),
 (
  b'singleAchievements', b'bob2021Circon_eu', b'p', b'B', 1),
 (
  b'singleAchievements', b'bob2021Dakillzor_eu', b'p', b'B', 1),
 (
  b'singleAchievements', b'bob2021NewMulti2k_eu', b'p', b'B', 1),
 (
  b'singleAchievements', b'bob2021Orzanel_eu', b'p', b'B', 1),
 (
  b'singleAchievements', b'bob2021Cabbagemechanic_na', b'p', b'B', 1),
 (
  b'singleAchievements', b'bob2021TragicLoss_na', b'p', b'B', 1),
 (
  b'singleAchievements', b'bob2021CmdrAF_na', b'p', b'B', 1),
 (
  b'singleAchievements', b'bob2021MasterTortoise_apac', b'p', b'B', 1),
 (
  b'singleAchievements', b'bob2021SummerTiger_apac', b'p', b'B', 1),
 (
  b'singleAchievements', b'bob2021Maharlika_apac', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_4', b'p', b'B', 1),
 (
  b'singleAchievements', b'gagarin21', b'p', b'B', 1),
 (
  b'ranked_10x10', b'xp', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'wins', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'losses', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'frags', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'frags8p', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'shots', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'directHits', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'spotted', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'piercings', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'ranked_10x10', b'playedBonusBattles', b'p', b'I', 4000000001L),
 (
  b'maxRanked_10x10', b'maxXP', b'p', b'H', 60001),
 (
  b'maxRanked_10x10', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxRanked_10x10', b'maxFrags', b'p', b'B', 201),
 (
  b'maxRanked_10x10', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxRanked_10x10', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxRanked_10x10', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'comp7Season1', b'xp', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'wins', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'losses', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'frags', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'shots', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'directHits', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'spotted', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'piercings', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'winSeries', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'squadWinSeries', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'comp7PrestigePoints', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'roleSkillUsed', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'healthRepair', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'poiCapturable', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'superSquadBattlesCount', b'p', b'I', 4000000001L),
 (
  b'comp7Season1', b'superSquadWins', b'p', b'I', 4000000001L),
 (
  b'maxComp7Season1', b'maxXP', b'p', b'H', 60001),
 (
  b'maxComp7Season1', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7Season1', b'maxFrags', b'p', b'B', 201),
 (
  b'maxComp7Season1', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7Season1', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxComp7Season1', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7Season1', b'maxComp7PrestigePoints', b'p', b'H', 60001),
 (
  b'maxComp7Season1', b'maxComp7PrestigePointsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7Season1', b'maxEquipmentDamageDealt', b'p', b'H', 60001),
 (
  b'maxComp7Season1', b'maxEquipmentDamageDealtVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7Season1', b'maxHealthRepair', b'p', b'H', 60001),
 (
  b'maxComp7Season1', b'maxHealthRepairVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7Season1', b'maxWinSeries', b'p', b'H', 60001),
 (
  b'maxComp7Season1', b'maxSquadWinSeries', b'p', b'H', 60001),
 (
  b'singleAchievements', b'BattlePassCommonPr_5', b'p', b'B', 1),
 (
  b'singleAchievements', b'mapboxSeason1', b'p', b'B', 1),
 (
  b'singleAchievements', b'mapboxSeason2', b'p', b'B', 1),
 (
  b'singleAchievements', b'mapboxSeason3', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_6', b'p', b'B', 1),
 (
  b'achievements', b'wtxHunterWins', b'p', b'I', 4294967295L),
 (
  b'achievements', b'wtxBossWins', b'p', b'I', 4294967295L),
 (
  b'achievements', b'wtxSpecBossDefeat', b'p', b'I', 4294967295L),
 (
  b'steamAchievements', b'steamBattleCredits', b'p', b'I', 4000000001L),
 (
  b'steamAchievements', b'steamLittleSavingsMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamMintedCoinMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamKingMidasMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamBattleXP', b'p', b'I', 4000000001L),
 (
  b'steamAchievements', b'steamGoodStudentMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamBattleHardenedMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamExperienceMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamFreeXP', b'p', b'I', 4000000001L),
 (
  b'steamAchievements', b'steamHandyMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamUniversalResourceMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamPowerKnowledgeMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamSuchWorkMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamNothingPersonalMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamTheBeginningMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamMasteryMarks', b'p', b'I', 4000000001L),
 (
  b'steamAchievements', b'steamGetMaxMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamThreeCheersMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamGoldenFiveMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamNotPerfectMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamForWarriorMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamForSteelWallMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamForBonecrusherMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamOrderMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamSpottedMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamFighterMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamBasePoints', b'p', b'I', 4000000001L),
 (
  b'steamAchievements', b'steamBasePointsMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamHardCharacter', b'p', b'I', 4000000001L),
 (
  b'steamAchievements', b'steamHardCharacterMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamMedium', b'p', b'I', 4000000001L),
 (
  b'steamAchievements', b'steamMediumMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamATSPG', b'p', b'I', 4000000001L),
 (
  b'steamAchievements', b'steamATSPGMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamDieHardMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamDestroyerMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamMediumPerformanceMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamReconnoiter', b'p', b'I', 4000000001L),
 (
  b'steamAchievements', b'steamReconnoiterMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamPotentialStun', b'p', b'I', 4000000001L),
 (
  b'steamAchievements', b'steamPotentialStunMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamMileage', b'p', b'I', 4000000001L),
 (
  b'steamAchievements', b'steamMileageMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamHorizonSupportMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamSmallSupportMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamBreakThrough', b'p', b'I', 4000000001L),
 (
  b'steamAchievements', b'steamBreakThroughMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamStop', b'p', b'I', 4000000001L),
 (
  b'steamAchievements', b'steamStopMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamRandomFightMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamMainGunMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamShootToKillMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamBruteForceMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamGuerrillaMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamImpenetrableMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamTurnOffMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamRadioMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamLastHeroMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamTopLeague', b'p', b'H', 6001),
 (
  b'steamAchievements', b'steamTopLeagueMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamBootcampMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamBriefingMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamGetTankLevel5Medal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamGetTankLevel6Medal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamGetTankLevel7Medal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamGetTankLevel8Medal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamGetTankLevel9Medal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamGetTankLevel10Medal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamGetTankLevel11Medal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamDoPotapovQuestMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamDoAllBranchPotapovQuestMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamDoOperationMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamEquipTypeMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamShellTypeMedal', b'p', b'B', 1),
 (
  b'steamAchievements', b'steamSpotted', b'p', b'I', 4000000001L),
 (
  b'steamAchievements', b'steamFrags', b'p', b'H', 6001),
 (
  b'steamAchievements', b'steamBattleHeroes', b'p', b'I', 4000000001L),
 (
  b'achievements', b'whiteTiger2012', b'p', b'B', 201),
 (
  b'singleAchievements', b'NY22_AtmsphrLevel', b'p', b'B', 1),
 (
  b'singleAchievements', b'NY22_CelebChallenge', b'p', b'B', 1),
 (
  b'achievements', b'lunarNY2022Progression', b'p', b'B', 5),
 (
  b'singleAchievements', b'BattlePassCommonPr_7', b'p', b'B', 1),
 (
  b'achievements', b'oowTankmanWins', b'p', b'H', 60001),
 (
  b'achievements', b'oowStrategistWins', b'p', b'H', 60001),
 (
  b'achievements', b'oowCompetetiveWin', b'p', b'H', 60001),
 (
  b'singleAchievements', b'oowCBTParticipant', b'p', b'B', 1),
 (
  b'achievements', b'mapboxUniversal', b'p', b'H', 60001),
 (
  b'achievements', b'wclTournamentParticipant', b'p', b'H', 60001),
 (
  b'achievements', b'wclParticipant', b'p', b'H', 60001),
 (
  b'singleAchievements', b'BattlePassCommonPr_8', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_8ru', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_8quest', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_9', b'p', b'B', 1),
 (
  b'achievements', b'wt2022HunterWins', b'p', b'I', 4294967295L),
 (
  b'achievements', b'wt2022BossWins', b'p', b'I', 4294967295L),
 (
  b'achievements', b'wt2022SpecBossDefeat', b'p', b'I', 4294967295L),
 (
  b'singleAchievements', b'comp7Season1', b'p', b'B', 1),
 (
  b'singleAchievements', b'hw2022Medal01', b'p', b'B', 1),
 (
  b'singleAchievements', b'hw2022Medal02', b'p', b'B', 1),
 (
  b'singleAchievements', b'NY23_AtmsphrLevel', b'p', b'B', 1),
 (
  b'singleAchievements', b'NY23_CelebChallenge', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_NY23', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_10', b'p', b'B', 1),
 (
  b'comp7Season2', b'xp', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'wins', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'losses', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'frags', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'shots', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'directHits', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'spotted', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'piercings', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'winSeries', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'squadWinSeries', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'comp7PrestigePoints', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'roleSkillUsed', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'healthRepair', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'poiCapturable', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'superSquadBattlesCount', b'p', b'I', 4000000001L),
 (
  b'comp7Season2', b'superSquadWins', b'p', b'I', 4000000001L),
 (
  b'maxComp7Season2', b'maxXP', b'p', b'H', 60001),
 (
  b'maxComp7Season2', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7Season2', b'maxFrags', b'p', b'B', 201),
 (
  b'maxComp7Season2', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7Season2', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxComp7Season2', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7Season2', b'maxComp7PrestigePoints', b'p', b'H', 60001),
 (
  b'maxComp7Season2', b'maxComp7PrestigePointsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7Season2', b'maxEquipmentDamageDealt', b'p', b'H', 60001),
 (
  b'maxComp7Season2', b'maxEquipmentDamageDealtVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7Season2', b'maxHealthRepair', b'p', b'H', 60001),
 (
  b'maxComp7Season2', b'maxHealthRepairVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7Season2', b'maxWinSeries', b'p', b'H', 60001),
 (
  b'maxComp7Season2', b'maxSquadWinSeries', b'p', b'H', 60001),
 (
  b'singleAchievements', b'comp7_2023_1', b'p', b'B', 1),
 (
  b'singleAchievements', b'Cosmic_MartianStalker', b'p', b'B', 1),
 (
  b'singleAchievements', b'Cosmic_SpaceTrace', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_11', b'p', b'B', 1),
 (
  b'singleAchievements', b'onboardingMedal', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_12', b'p', b'B', 1),
 (
  b'comp7Season3', b'xp', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'wins', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'losses', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'frags', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'shots', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'directHits', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'spotted', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'piercings', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'winSeries', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'squadWinSeries', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'comp7PrestigePoints', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'roleSkillUsed', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'healthRepair', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'poiCapturable', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'superSquadBattlesCount', b'p', b'I', 4000000001L),
 (
  b'comp7Season3', b'superSquadWins', b'p', b'I', 4000000001L),
 (
  b'maxComp7Season3', b'maxXP', b'p', b'H', 60001),
 (
  b'maxComp7Season3', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7Season3', b'maxFrags', b'p', b'B', 201),
 (
  b'maxComp7Season3', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7Season3', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxComp7Season3', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7Season3', b'maxComp7PrestigePoints', b'p', b'H', 60001),
 (
  b'maxComp7Season3', b'maxComp7PrestigePointsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7Season3', b'maxEquipmentDamageDealt', b'p', b'H', 60001),
 (
  b'maxComp7Season3', b'maxEquipmentDamageDealtVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7Season3', b'maxHealthRepair', b'p', b'H', 60001),
 (
  b'maxComp7Season3', b'maxHealthRepairVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7Season3', b'maxWinSeries', b'p', b'H', 60001),
 (
  b'maxComp7Season3', b'maxSquadWinSeries', b'p', b'H', 60001),
 (
  b'comp7ArchiveGriffin', b'xp', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'wins', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'losses', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'frags', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'shots', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'directHits', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'spotted', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'piercings', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'winSeries', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'squadWinSeries', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'comp7PrestigePoints', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'roleSkillUsed', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'healthRepair', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'poiCapturable', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'superSquadBattlesCount', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveGriffin', b'superSquadWins', b'p', b'I', 4000000001L),
 (
  b'maxComp7ArchiveGriffin', b'maxXP', b'p', b'H', 60001),
 (
  b'maxComp7ArchiveGriffin', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchiveGriffin', b'maxFrags', b'p', b'B', 201),
 (
  b'maxComp7ArchiveGriffin', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchiveGriffin', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxComp7ArchiveGriffin', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchiveGriffin', b'maxComp7PrestigePoints', b'p', b'H', 60001),
 (
  b'maxComp7ArchiveGriffin', b'maxComp7PrestigePointsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchiveGriffin', b'maxEquipmentDamageDealt', b'p', b'H', 60001),
 (
  b'maxComp7ArchiveGriffin', b'maxEquipmentDamageDealtVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchiveGriffin', b'maxHealthRepair', b'p', b'H', 60001),
 (
  b'maxComp7ArchiveGriffin', b'maxHealthRepairVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchiveGriffin', b'maxWinSeries', b'p', b'H', 60001),
 (
  b'maxComp7ArchiveGriffin', b'maxSquadWinSeries', b'p', b'H', 60001),
 (
  b'singleAchievements', b'comp7_3_1', b'p', b'B', 1),
 (
  b'achievements', b'wt2023HunterWins', b'p', b'I', 4294967295L),
 (
  b'achievements', b'wt2023BossWins', b'p', b'I', 4294967295L),
 (
  b'achievements', b'wt2023MaxPlasma', b'p', b'I', 4294967295L),
 (
  b'singleAchievements', b'hw2023Medal', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_12extra', b'p', b'B', 1),
 (
  b'singleAchievements', b'NY24_CelebChallenge', b'p', b'B', 1),
 (
  b'singleAchievements', b'NY24_AtmsphrLevel', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_3_2', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_NY24', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_13', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_3_3', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_3_yearly_iron', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_3_yearly_bronze', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_3_yearly_silver', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_3_yearly_gold', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_3_yearly_champion', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_3_yearly_legend', b'p', b'B', 1),
 (
  b'singleAchievements', b'Cosmic_StarTrekCrew', b'p', b'B', 1),
 (
  b'singleAchievements', b'Cosmic_LiveLongAndProsper', b'p', b'B', 1),
 (
  b'singleAchievements', b'Cosmic_KlingonValor', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_14', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_4_1', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_4_2', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_4_3', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_4_yearly_iron', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_4_yearly_bronze', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_4_yearly_silver', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_4_yearly_gold', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_4_yearly_champion', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_4_yearly_legend', b'p', b'B', 1),
 (
  b'singleAchievements', b'dDayFighter', b'p', b'B', 1),
 (
  b'achievements', b'wt2024HunterWins', b'p', b'I', 4294967295L),
 (
  b'achievements', b'wt2024BossWins', b'p', b'I', 4294967295L),
 (
  b'achievements', b'wt2024HunterWinsEpic', b'p', b'I', 4294967295L),
 (
  b'singleAchievements', b'BattlePassCommonPr_15', b'p', b'B', 1),
 (
  b'comp7ArchivePegasus', b'xp', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'wins', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'losses', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'frags', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'shots', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'directHits', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'spotted', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'piercings', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'winSeries', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'squadWinSeries', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'comp7PrestigePoints', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'roleSkillUsed', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'healthRepair', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'poiCapturable', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'superSquadBattlesCount', b'p', b'I', 4000000001L),
 (
  b'comp7ArchivePegasus', b'superSquadWins', b'p', b'I', 4000000001L),
 (
  b'maxComp7ArchivePegasus', b'maxXP', b'p', b'H', 60001),
 (
  b'maxComp7ArchivePegasus', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchivePegasus', b'maxFrags', b'p', b'B', 201),
 (
  b'maxComp7ArchivePegasus', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchivePegasus', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxComp7ArchivePegasus', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchivePegasus', b'maxComp7PrestigePoints', b'p', b'H', 60001),
 (
  b'maxComp7ArchivePegasus', b'maxComp7PrestigePointsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchivePegasus', b'maxEquipmentDamageDealt', b'p', b'H', 60001),
 (
  b'maxComp7ArchivePegasus', b'maxEquipmentDamageDealtVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchivePegasus', b'maxHealthRepair', b'p', b'H', 60001),
 (
  b'maxComp7ArchivePegasus', b'maxHealthRepairVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchivePegasus', b'maxWinSeries', b'p', b'H', 60001),
 (
  b'maxComp7ArchivePegasus', b'maxSquadWinSeries', b'p', b'H', 60001),
 (
  b'achievements', b'mapboxClimateExpert', b'p', b'H', 60001),
 (
  b'singleAchievements', b'hw2024Medal', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_15extra', b'p', b'B', 1),
 (
  b'singleAchievements', b'NY25_AtmsphrLevel', b'p', b'B', 1),
 (
  b'singleAchievements', b'NY25_CelebChallenge', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_NY25', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_16', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_17', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_17extra_1', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_17extra_2', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_17extra_3', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_18', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_18extra_1', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_18extra_2', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_NY26', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_19', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_20', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_21', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_21extra_1', b'p', b'B', 1),
 (
  b'singleAchievements', b'BattlePassCommonPr_21extra_2', b'p', b'B', 1),
 (
  b'singleAchievements', b'BPReserveAchievement_4', b'p', b'B', 1),
 (
  b'singleAchievements', b'BPReserveAchievement_5', b'p', b'B', 1),
 (
  b'singleAchievements', b'BPReserveAchievement_6', b'p', b'B', 1),
 (
  b'singleAchievements', b'BPReserveAchievement_7', b'p', b'B', 1),
 (
  b'singleAchievements', b'BPReserveAchievement_9', b'p', b'B', 1),
 (
  b'singleAchievements', b'vDayHero', b'p', b'B', 1),
 (
  b'singleAchievements', b'ls2025Medal', b'p', b'B', 1),
 (
  b'singleAchievements', b'meritPM3', b'p', b'B', 1),
 (
  b'achievements', b'readyForBattleAssault', b'p', b'B', 4),
 (
  b'achievements', b'readyForBattleSniper', b'p', b'B', 4),
 (
  b'achievements', b'readyForBattleSupport', b'p', b'B', 4),
 (
  b'achievements', b'readyForBattleFossaAssault', b'p', b'B', 4),
 (
  b'achievements', b'readyForBattleFossaSniper', b'p', b'B', 4),
 (
  b'achievements', b'readyForBattleFossaSupport', b'p', b'B', 4),
 (
  b'comp7ArchiveManticore', b'xp', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'wins', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'losses', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'frags', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'shots', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'directHits', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'spotted', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'piercings', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'winSeries', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'squadWinSeries', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'comp7PrestigePoints', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'roleSkillUsed', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'healthRepair', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'poiCapturable', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'superSquadBattlesCount', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveManticore', b'superSquadWins', b'p', b'I', 4000000001L),
 (
  b'maxComp7ArchiveManticore', b'maxXP', b'p', b'H', 60001),
 (
  b'maxComp7ArchiveManticore', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchiveManticore', b'maxFrags', b'p', b'B', 201),
 (
  b'maxComp7ArchiveManticore', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchiveManticore', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxComp7ArchiveManticore', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchiveManticore', b'maxComp7PrestigePoints', b'p', b'H', 60001),
 (
  b'maxComp7ArchiveManticore', b'maxComp7PrestigePointsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchiveManticore', b'maxEquipmentDamageDealt', b'p', b'H', 60001),
 (
  b'maxComp7ArchiveManticore', b'maxEquipmentDamageDealtVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchiveManticore', b'maxHealthRepair', b'p', b'H', 60001),
 (
  b'maxComp7ArchiveManticore', b'maxHealthRepairVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchiveManticore', b'maxWinSeries', b'p', b'H', 60001),
 (
  b'maxComp7ArchiveManticore', b'maxSquadWinSeries', b'p', b'H', 60001),
 (
  b'singleAchievements', b'comp7_5_1', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_5_2', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_5_3', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_5_yearly_iron', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_5_yearly_bronze', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_5_yearly_silver', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_5_yearly_gold', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_5_yearly_champion', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_5_yearly_legend', b'p', b'B', 1),
 (
  b'singleAchievements', b'ls2_0Medal', b'p', b'B', 1),
 (
  b'singleAchievements', b'sccHero', b'p', b'B', 1),
 (
  b'singleAchievements', b'wt2025progression', b'p', b'B', 1),
 (
  b'singleAchievements', b'twoPointZeroMedal', b'p', b'B', 1),
 (
  b'singleAchievements', b'twoPointZeroCollectorMedal', b'p', b'B', 1),
 (
  b'singleAchievements', b'hw2025Medal', b'p', b'B', 1),
 (
  b'singleAchievements', b'hw2026Medal_1', b'p', b'B', 1),
 (
  b'singleAchievements', b'hw2026Medal_2', b'p', b'B', 1),
 (
  b'singleAchievements', b'hw2026Medal_3', b'p', b'B', 1),
 (
  b'singleAchievements', b'grinch_medal_2026', b'p', b'B', 1),
 (
  b'singleAchievements', b'NY26_AtmsphrLevel', b'p', b'B', 1),
 (
  b'singleAchievements', b'NY26_CelebChallenge', b'p', b'B', 1),
 (
  b'singleAchievements', b'HO27_AtmsphrLevel', b'p', b'B', 1),
 (
  b'singleAchievements', b'HO27_CelebChallenge', b'p', b'B', 1),
 (
  b'singleAchievements', b'LunarNY2026CN', b'p', b'B', 1),
 (
  b'singleAchievements', b'wot16thAnniversary', b'p', b'B', 1),
 (
  b'singleAchievements', b'FortRushMedal_2026', b'p', b'B', 1),
 (
  b'singleAchievements', b'wt2026progression', b'p', b'B', 1),
 (
  b'comp7ArchiveDragon', b'xp', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'battlesCount', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'wins', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'winAndSurvived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'losses', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'survivedBattles', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'frags', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'shots', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'directHits', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'spotted', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'damageDealt', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'damageReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'capturePoints', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'droppedCapturePoints', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'originalXP', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'damageAssistedTrack', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'damageAssistedRadio', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'directHitsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'noDamageDirectHitsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'piercingsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'explosionHitsReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'explosionHits', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'piercings', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'potentialDamageReceived', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'damageBlockedByArmor', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'battlesOnStunningVehicles', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'stunNum', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'damageAssistedStun', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'winSeries', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'squadWinSeries', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'comp7PrestigePoints', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'roleSkillUsed', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'healthRepair', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'poiCapturable', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'superSquadBattlesCount', b'p', b'I', 4000000001L),
 (
  b'comp7ArchiveDragon', b'superSquadWins', b'p', b'I', 4000000001L),
 (
  b'maxComp7ArchiveDragon', b'maxXP', b'p', b'H', 60001),
 (
  b'maxComp7ArchiveDragon', b'maxXPVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchiveDragon', b'maxFrags', b'p', b'B', 201),
 (
  b'maxComp7ArchiveDragon', b'maxFragsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchiveDragon', b'maxDamage', b'p', b'H', 60001),
 (
  b'maxComp7ArchiveDragon', b'maxDamageVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchiveDragon', b'maxComp7PrestigePoints', b'p', b'H', 60001),
 (
  b'maxComp7ArchiveDragon', b'maxComp7PrestigePointsVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchiveDragon', b'maxEquipmentDamageDealt', b'p', b'H', 60001),
 (
  b'maxComp7ArchiveDragon', b'maxEquipmentDamageDealtVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchiveDragon', b'maxHealthRepair', b'p', b'H', 60001),
 (
  b'maxComp7ArchiveDragon', b'maxHealthRepairVehicle', b'p', b'I', 4294967295L),
 (
  b'maxComp7ArchiveDragon', b'maxWinSeries', b'p', b'H', 60001),
 (
  b'maxComp7ArchiveDragon', b'maxSquadWinSeries', b'p', b'H', 60001),
 (
  b'singleAchievements', b'comp7_6_1', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_6_yearly_iron', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_6_yearly_bronze', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_6_yearly_silver', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_6_yearly_gold', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_6_yearly_champion', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_6_yearly_legend', b'p', b'B', 1),
 (
  b'singleAchievements', b'grinch_medal_2027', b'p', b'B', 1),
 (
  b'singleAchievements', b'comp7_6_2', b'p', b'B', 1))
RECORD_INDICES = dict((rec[:2], idx) for idx, rec in enumerate(RECORDS))
RECORD_DB_IDS = {(b'total', b'creationTime'): 68, 
   (b'total', b'lastBattleTime'): 7, 
   (b'total', b'battleLifeTime'): 8, 
   (b'total', b'treesCut'): 20, 
   (b'total', b'mileage'): 160, 
   (b'total', b'battlesCount'): 226, 
   (b'a15x15', b'xp'): 1, 
   (b'a15x15', b'battlesCount'): 3, 
   (b'a15x15', b'wins'): 4, 
   (b'a15x15', b'winAndSurvived'): 9, 
   (b'a15x15', b'losses'): 5, 
   (b'a15x15', b'survivedBattles'): 6, 
   (b'a15x15', b'frags'): 11, 
   (b'a15x15', b'frags8p'): 13, 
   (b'a15x15', b'shots'): 15, 
   (b'a15x15', b'directHits'): 16, 
   (b'a15x15', b'spotted'): 17, 
   (b'a15x15', b'damageDealt'): 18, 
   (b'a15x15', b'damageReceived'): 19, 
   (b'a15x15', b'capturePoints'): 21, 
   (b'a15x15', b'droppedCapturePoints'): 22, 
   (b'a15x15', b'xpBefore8_8'): 155, 
   (b'a15x15', b'battlesCountBefore8_8'): 156, 
   (b'a15x15', b'battlesCountBefore9_0'): 246, 
   (b'a15x15_2', b'originalXP'): 157, 
   (b'a15x15_2', b'damageAssistedTrack'): 158, 
   (b'a15x15_2', b'damageAssistedRadio'): 159, 
   (b'a15x15_2', b'directHitsReceived'): 161, 
   (b'a15x15_2', b'noDamageDirectHitsReceived'): 162, 
   (b'a15x15_2', b'piercingsReceived'): 163, 
   (b'a15x15_2', b'explosionHitsReceived'): 166, 
   (b'a15x15_2', b'explosionHits'): 164, 
   (b'a15x15_2', b'piercings'): 165, 
   (b'a15x15_2', b'potentialDamageReceived'): 238, 
   (b'a15x15_2', b'damageBlockedByArmor'): 239, 
   (b'a15x15_2', b'battlesOnStunningVehicles'): 885, 
   (b'a15x15_2', b'stunNum'): 886, 
   (b'a15x15_2', b'damageAssistedStun'): 887, 
   (b'company', b'xp'): 80, 
   (b'company', b'battlesCount'): 81, 
   (b'company', b'wins'): 82, 
   (b'company', b'losses'): 83, 
   (b'company', b'survivedBattles'): 84, 
   (b'company', b'frags'): 85, 
   (b'company', b'shots'): 86, 
   (b'company', b'directHits'): 87, 
   (b'company', b'spotted'): 88, 
   (b'company', b'damageDealt'): 89, 
   (b'company', b'damageReceived'): 90, 
   (b'company', b'capturePoints'): 91, 
   (b'company', b'droppedCapturePoints'): 92, 
   (b'company', b'xpBefore8_9'): 212, 
   (b'company', b'battlesCountBefore8_9'): 213, 
   (b'company', b'battlesCountBefore9_0'): 247, 
   (b'company2', b'originalXP'): 169, 
   (b'company2', b'damageAssistedTrack'): 170, 
   (b'company2', b'damageAssistedRadio'): 171, 
   (b'company2', b'directHitsReceived'): 173, 
   (b'company2', b'noDamageDirectHitsReceived'): 174, 
   (b'company2', b'piercingsReceived'): 175, 
   (b'company2', b'explosionHitsReceived'): 176, 
   (b'company2', b'explosionHits'): 177, 
   (b'company2', b'piercings'): 178, 
   (b'company2', b'potentialDamageReceived'): 240, 
   (b'company2', b'damageBlockedByArmor'): 241, 
   (b'company2', b'battlesOnStunningVehicles'): 888, 
   (b'company2', b'stunNum'): 889, 
   (b'company2', b'damageAssistedStun'): 890, 
   (b'clan', b'xp'): 93, 
   (b'clan', b'battlesCount'): 94, 
   (b'clan', b'wins'): 95, 
   (b'clan', b'losses'): 96, 
   (b'clan', b'survivedBattles'): 97, 
   (b'clan', b'frags'): 98, 
   (b'clan', b'shots'): 99, 
   (b'clan', b'directHits'): 100, 
   (b'clan', b'spotted'): 101, 
   (b'clan', b'damageDealt'): 102, 
   (b'clan', b'damageReceived'): 103, 
   (b'clan', b'capturePoints'): 104, 
   (b'clan', b'droppedCapturePoints'): 105, 
   (b'clan', b'xpBefore8_9'): 214, 
   (b'clan', b'battlesCountBefore8_9'): 215, 
   (b'clan', b'battlesCountBefore9_0'): 248, 
   (b'clan2', b'originalXP'): 179, 
   (b'clan2', b'damageAssistedTrack'): 180, 
   (b'clan2', b'damageAssistedRadio'): 181, 
   (b'clan2', b'directHitsReceived'): 183, 
   (b'clan2', b'noDamageDirectHitsReceived'): 184, 
   (b'clan2', b'piercingsReceived'): 185, 
   (b'clan2', b'explosionHitsReceived'): 186, 
   (b'clan2', b'explosionHits'): 187, 
   (b'clan2', b'piercings'): 188, 
   (b'clan2', b'potentialDamageReceived'): 242, 
   (b'clan2', b'damageBlockedByArmor'): 243, 
   (b'clan2', b'battlesOnStunningVehicles'): 891, 
   (b'clan2', b'stunNum'): 892, 
   (b'clan2', b'damageAssistedStun'): 893, 
   (b'a7x7', b'xp'): 189, 
   (b'a7x7', b'battlesCount'): 190, 
   (b'a7x7', b'wins'): 191, 
   (b'a7x7', b'winAndSurvived'): 216, 
   (b'a7x7', b'losses'): 192, 
   (b'a7x7', b'survivedBattles'): 193, 
   (b'a7x7', b'frags'): 194, 
   (b'a7x7', b'frags8p'): 217, 
   (b'a7x7', b'shots'): 195, 
   (b'a7x7', b'directHits'): 196, 
   (b'a7x7', b'spotted'): 197, 
   (b'a7x7', b'damageDealt'): 198, 
   (b'a7x7', b'damageReceived'): 199, 
   (b'a7x7', b'capturePoints'): 200, 
   (b'a7x7', b'droppedCapturePoints'): 201, 
   (b'a7x7', b'originalXP'): 202, 
   (b'a7x7', b'damageAssistedTrack'): 203, 
   (b'a7x7', b'damageAssistedRadio'): 204, 
   (b'a7x7', b'directHitsReceived'): 206, 
   (b'a7x7', b'noDamageDirectHitsReceived'): 207, 
   (b'a7x7', b'piercingsReceived'): 208, 
   (b'a7x7', b'explosionHitsReceived'): 209, 
   (b'a7x7', b'explosionHits'): 210, 
   (b'a7x7', b'piercings'): 211, 
   (b'a7x7', b'potentialDamageReceived'): 244, 
   (b'a7x7', b'damageBlockedByArmor'): 245, 
   (b'a7x7', b'battlesCountBefore9_0'): 249, 
   (b'a7x7', b'battlesOnStunningVehicles'): 894, 
   (b'a7x7', b'stunNum'): 895, 
   (b'a7x7', b'damageAssistedStun'): 896, 
   (b'rated7x7', b'xp'): 545, 
   (b'rated7x7', b'battlesCount'): 546, 
   (b'rated7x7', b'wins'): 547, 
   (b'rated7x7', b'winAndSurvived'): 548, 
   (b'rated7x7', b'losses'): 549, 
   (b'rated7x7', b'survivedBattles'): 550, 
   (b'rated7x7', b'frags'): 551, 
   (b'rated7x7', b'frags8p'): 552, 
   (b'rated7x7', b'shots'): 553, 
   (b'rated7x7', b'directHits'): 554, 
   (b'rated7x7', b'spotted'): 555, 
   (b'rated7x7', b'damageDealt'): 556, 
   (b'rated7x7', b'damageReceived'): 557, 
   (b'rated7x7', b'capturePoints'): 558, 
   (b'rated7x7', b'droppedCapturePoints'): 559, 
   (b'rated7x7', b'originalXP'): 560, 
   (b'rated7x7', b'damageAssistedTrack'): 561, 
   (b'rated7x7', b'damageAssistedRadio'): 562, 
   (b'rated7x7', b'directHitsReceived'): 563, 
   (b'rated7x7', b'noDamageDirectHitsReceived'): 564, 
   (b'rated7x7', b'piercingsReceived'): 565, 
   (b'rated7x7', b'explosionHitsReceived'): 566, 
   (b'rated7x7', b'explosionHits'): 567, 
   (b'rated7x7', b'piercings'): 568, 
   (b'rated7x7', b'potentialDamageReceived'): 569, 
   (b'rated7x7', b'damageBlockedByArmor'): 570, 
   (b'rated7x7', b'battlesOnStunningVehicles'): 897, 
   (b'rated7x7', b'stunNum'): 898, 
   (b'rated7x7', b'damageAssistedStun'): 899, 
   (b'max15x15', b'maxXP'): 2, 
   (b'max15x15', b'maxXPVehicle'): 69, 
   (b'max15x15', b'maxFrags'): 12, 
   (b'max15x15', b'maxFragsVehicle'): 70, 
   (b'max15x15', b'maxDamage'): 218, 
   (b'max15x15', b'maxDamageVehicle'): 219, 
   (b'max7x7', b'maxXP'): 220, 
   (b'max7x7', b'maxXPVehicle'): 221, 
   (b'max7x7', b'maxFrags'): 222, 
   (b'max7x7', b'maxFragsVehicle'): 223, 
   (b'max7x7', b'maxDamage'): 224, 
   (b'max7x7', b'maxDamageVehicle'): 225, 
   (b'maxRated7x7', b'maxXP'): 571, 
   (b'maxRated7x7', b'maxXPVehicle'): 572, 
   (b'maxRated7x7', b'maxFrags'): 573, 
   (b'maxRated7x7', b'maxFragsVehicle'): 574, 
   (b'maxRated7x7', b'maxDamage'): 575, 
   (b'maxRated7x7', b'maxDamageVehicle'): 576, 
   (b'achievements', b'fragsBeast'): 14, 
   (b'achievements', b'fragsSinai'): 108, 
   (b'achievements', b'fragsPatton'): 153, 
   (b'achievements', b'warrior'): 34, 
   (b'achievements', b'invader'): 35, 
   (b'achievements', b'sniper'): 36, 
   (b'achievements', b'sniper2'): 227, 
   (b'achievements', b'mainGun'): 228, 
   (b'achievements', b'defender'): 37, 
   (b'achievements', b'steelwall'): 38, 
   (b'achievements', b'supporter'): 39, 
   (b'achievements', b'scout'): 40, 
   (b'achievements', b'evileye'): 72, 
   (b'achievements', b'battleHeroes'): 10, 
   (b'achievements', b'sniperSeries'): 23, 
   (b'achievements', b'maxSniperSeries'): 24, 
   (b'achievements', b'invincibleSeries'): 25, 
   (b'achievements', b'maxInvincibleSeries'): 26, 
   (b'achievements', b'diehardSeries'): 27, 
   (b'achievements', b'maxDiehardSeries'): 28, 
   (b'achievements', b'killingSeries'): 29, 
   (b'achievements', b'maxKillingSeries'): 30, 
   (b'achievements', b'piercingSeries'): 31, 
   (b'achievements', b'maxPiercingSeries'): 32, 
   (b'achievements', b'medalKay'): 41, 
   (b'achievements', b'medalCarius'): 42, 
   (b'achievements', b'medalKnispel'): 43, 
   (b'achievements', b'medalPoppel'): 44, 
   (b'achievements', b'medalAbrams'): 45, 
   (b'achievements', b'medalLeClerc'): 46, 
   (b'achievements', b'medalLavrinenko'): 47, 
   (b'achievements', b'medalEkins'): 48, 
   (b'achievements', b'markOfMastery'): 79, 
   (b'achievements', b'medalWittmann'): 49, 
   (b'achievements', b'medalRadleyWalters'): 73, 
   (b'achievements', b'medalLafayettePool'): 74, 
   (b'achievements', b'heroesOfRassenay'): 110, 
   (b'achievements', b'medalBillotte'): 54, 
   (b'achievements', b'medalBrunoPietro'): 75, 
   (b'achievements', b'medalTarczay'): 76, 
   (b'achievements', b'medalBurda'): 53, 
   (b'achievements', b'medalPascucci'): 77, 
   (b'achievements', b'medalDumitru'): 78, 
   (b'achievements', b'medalOskin'): 51, 
   (b'achievements', b'medalLehvaslaiho'): 106, 
   (b'achievements', b'medalNikolas'): 107, 
   (b'achievements', b'medalBrothersInArms'): 143, 
   (b'achievements', b'medalCrucialContribution'): 144, 
   (b'achievements', b'medalOrlik'): 50, 
   (b'achievements', b'medalHalonen'): 52, 
   (b'achievements', b'medalKolobanov'): 55, 
   (b'achievements', b'medalFadin'): 56, 
   (b'achievements', b'medalDeLanglade'): 145, 
   (b'achievements', b'medalTamadaYoshio'): 146, 
   (b'singleAchievements', b'titleSniper'): 58, 
   (b'singleAchievements', b'invincible'): 59, 
   (b'singleAchievements', b'diehard'): 60, 
   (b'singleAchievements', b'handOfDeath'): 62, 
   (b'singleAchievements', b'armorPiercer'): 63, 
   (b'achievements', b'beasthunter'): 66, 
   (b'achievements', b'sinai'): 109, 
   (b'achievements', b'mousebane'): 67, 
   (b'achievements', b'raider'): 61, 
   (b'achievements', b'kamikaze'): 64, 
   (b'achievements', b'bombardier'): 147, 
   (b'achievements', b'huntsman'): 148, 
   (b'achievements', b'alaric'): 149, 
   (b'achievements', b'sturdy'): 150, 
   (b'achievements', b'ironMan'): 151, 
   (b'achievements', b'luckyDevil'): 152, 
   (b'achievements', b'pattonValley'): 154, 
   (b'achievements', b'lumberjack'): 65, 
   (b'achievements', b'tankExpertStrg'): 168, 
   (b'achievements', b'tankExpert'): 57, 
   (b'achievements', b'tankExpert0'): 112, 
   (b'achievements', b'tankExpert1'): 113, 
   (b'achievements', b'tankExpert2'): 114, 
   (b'achievements', b'tankExpert3'): 115, 
   (b'achievements', b'tankExpert4'): 116, 
   (b'achievements', b'tankExpert5'): 117, 
   (b'achievements', b'tankExpert6'): 118, 
   (b'achievements', b'tankExpert7'): 119, 
   (b'achievements', b'tankExpert8'): 120, 
   (b'achievements', b'tankExpert9'): 121, 
   (b'achievements', b'tankExpert10'): 122, 
   (b'achievements', b'tankExpert11'): 123, 
   (b'achievements', b'tankExpert12'): 124, 
   (b'achievements', b'tankExpert13'): 125, 
   (b'achievements', b'tankExpert14'): 126, 
   (b'achievements', b'mechanicEngineerStrg'): 167, 
   (b'achievements', b'mechanicEngineer'): 111, 
   (b'achievements', b'mechanicEngineer0'): 127, 
   (b'achievements', b'mechanicEngineer1'): 128, 
   (b'achievements', b'mechanicEngineer2'): 129, 
   (b'achievements', b'mechanicEngineer3'): 130, 
   (b'achievements', b'mechanicEngineer4'): 131, 
   (b'achievements', b'mechanicEngineer5'): 132, 
   (b'achievements', b'mechanicEngineer6'): 133, 
   (b'achievements', b'mechanicEngineer7'): 134, 
   (b'achievements', b'mechanicEngineer8'): 135, 
   (b'achievements', b'mechanicEngineer9'): 136, 
   (b'achievements', b'mechanicEngineer10'): 137, 
   (b'achievements', b'mechanicEngineer11'): 138, 
   (b'achievements', b'mechanicEngineer12'): 139, 
   (b'achievements', b'mechanicEngineer13'): 140, 
   (b'achievements', b'mechanicEngineer14'): 141, 
   (b'singleAchievements', b'battleCitizen'): 293, 
   (b'achievements', b'movingAvgDamage'): 294, 
   (b'achievements', b'damageRating'): 480, 
   (b'achievements', b'marksOnGun'): 295, 
   (b'achievements', b'medalMonolith'): 296, 
   (b'achievements', b'medalAntiSpgFire'): 297, 
   (b'achievements', b'medalGore'): 298, 
   (b'achievements', b'medalCoolBlood'): 299, 
   (b'achievements', b'medalStark'): 300, 
   (b'achievements', b'WFC2014WinSeries'): 488, 
   (b'achievements', b'maxWFC2014WinSeries'): 489, 
   (b'singleAchievements', b'WFC2014'): 490, 
   (b'achievements', b'EFC2016WinSeries'): 873, 
   (b'achievements', b'maxEFC2016WinSeries'): 874, 
   (b'singleAchievements', b'EFC2016'): 875, 
   (b'achievements', b'EFC2016Goleador'): 876, 
   (b'achievements', b'impenetrable'): 517, 
   (b'achievements', b'reliableComradeSeries'): 518, 
   (b'achievements', b'reliableComrade'): 519, 
   (b'achievements', b'maxAimerSeries'): 520, 
   (b'achievements', b'shootToKill'): 521, 
   (b'achievements', b'fighter'): 522, 
   (b'achievements', b'duelist'): 523, 
   (b'achievements', b'demolition'): 524, 
   (b'achievements', b'arsonist'): 525, 
   (b'achievements', b'bonecrusher'): 526, 
   (b'achievements', b'charmed'): 527, 
   (b'achievements', b'even'): 528, 
   (b'singleAchievements', b'aimer'): 529, 
   (b'achievements', b'deathTrackWinSeries'): 534, 
   (b'achievements', b'maxDeathTrackWinSeries'): 535, 
   (b'compensation', b'gold'): 142, 
   (b'achievements7x7', b'wolfAmongSheep'): 229, 
   (b'achievements7x7', b'wolfAmongSheepMedal'): 230, 
   (b'achievements7x7', b'geniusForWar'): 231, 
   (b'achievements7x7', b'geniusForWarMedal'): 232, 
   (b'achievements7x7', b'kingOfTheHill'): 233, 
   (b'singleAchievements', b'tacticalBreakthrough'): 237, 
   (b'achievements7x7', b'tacticalBreakthroughSeries'): 234, 
   (b'achievements7x7', b'maxTacticalBreakthroughSeries'): 235, 
   (b'achievements7x7', b'armoredFist'): 236, 
   (b'achievements7x7', b'godOfWar'): 286, 
   (b'achievements7x7', b'fightingReconnaissance'): 287, 
   (b'achievements7x7', b'fightingReconnaissanceMedal'): 288, 
   (b'achievements7x7', b'willToWinSpirit'): 289, 
   (b'achievements7x7', b'crucialShot'): 290, 
   (b'achievements7x7', b'crucialShotMedal'): 291, 
   (b'achievements7x7', b'forTacticalOperations'): 292, 
   (b'achievements7x7', b'promisingFighter'): 469, 
   (b'achievements7x7', b'promisingFighterMedal'): 470, 
   (b'achievements7x7', b'heavyFire'): 471, 
   (b'achievements7x7', b'heavyFireMedal'): 472, 
   (b'achievements7x7', b'ranger'): 473, 
   (b'achievements7x7', b'rangerMedal'): 474, 
   (b'achievements7x7', b'fireAndSteel'): 475, 
   (b'achievements7x7', b'fireAndSteelMedal'): 476, 
   (b'achievements7x7', b'pyromaniac'): 477, 
   (b'achievements7x7', b'pyromaniacMedal'): 478, 
   (b'achievements7x7', b'noMansLand'): 479, 
   (b'achievements7x7', b'guerrilla'): 495, 
   (b'achievements7x7', b'guerrillaMedal'): 496, 
   (b'achievements7x7', b'infiltrator'): 497, 
   (b'achievements7x7', b'infiltratorMedal'): 498, 
   (b'achievements7x7', b'sentinel'): 499, 
   (b'achievements7x7', b'sentinelMedal'): 500, 
   (b'achievements7x7', b'prematureDetonation'): 501, 
   (b'achievements7x7', b'prematureDetonationMedal'): 502, 
   (b'achievements7x7', b'bruteForce'): 503, 
   (b'achievements7x7', b'bruteForceMedal'): 504, 
   (b'achievements7x7', b'awardCount'): 505, 
   (b'achievements7x7', b'battleTested'): 506, 
   (b'historical', b'xp'): 250, 
   (b'historical', b'battlesCount'): 251, 
   (b'historical', b'wins'): 252, 
   (b'historical', b'winAndSurvived'): 253, 
   (b'historical', b'losses'): 254, 
   (b'historical', b'survivedBattles'): 255, 
   (b'historical', b'frags'): 256, 
   (b'historical', b'frags8p'): 257, 
   (b'historical', b'shots'): 258, 
   (b'historical', b'directHits'): 259, 
   (b'historical', b'spotted'): 260, 
   (b'historical', b'damageDealt'): 261, 
   (b'historical', b'damageReceived'): 262, 
   (b'historical', b'capturePoints'): 263, 
   (b'historical', b'droppedCapturePoints'): 264, 
   (b'historical', b'originalXP'): 265, 
   (b'historical', b'damageAssistedTrack'): 266, 
   (b'historical', b'damageAssistedRadio'): 267, 
   (b'historical', b'directHitsReceived'): 268, 
   (b'historical', b'noDamageDirectHitsReceived'): 269, 
   (b'historical', b'piercingsReceived'): 270, 
   (b'historical', b'explosionHitsReceived'): 271, 
   (b'historical', b'explosionHits'): 272, 
   (b'historical', b'piercings'): 273, 
   (b'historical', b'potentialDamageReceived'): 274, 
   (b'historical', b'damageBlockedByArmor'): 275, 
   (b'historical', b'battlesOnStunningVehicles'): 900, 
   (b'historical', b'stunNum'): 901, 
   (b'historical', b'damageAssistedStun'): 902, 
   (b'maxHistorical', b'maxXP'): 276, 
   (b'maxHistorical', b'maxXPVehicle'): 277, 
   (b'maxHistorical', b'maxFrags'): 278, 
   (b'maxHistorical', b'maxFragsVehicle'): 279, 
   (b'maxHistorical', b'maxDamage'): 280, 
   (b'maxHistorical', b'maxDamageVehicle'): 281, 
   (b'historicalAchievements', b'guardsman'): 282, 
   (b'historicalAchievements', b'makerOfHistory'): 283, 
   (b'historicalAchievements', b'bothSidesWins'): 284, 
   (b'historicalAchievements', b'weakVehiclesWins'): 285, 
   (b'uniqueAchievements', b'histBattle1_battlefield'): 301, 
   (b'uniqueAchievements', b'histBattle1_historyLessons'): 302, 
   (b'uniqueAchievements', b'histBattle2_battlefield'): 303, 
   (b'uniqueAchievements', b'histBattle2_historyLessons'): 304, 
   (b'uniqueAchievements', b'histBattle3_battlefield'): 305, 
   (b'uniqueAchievements', b'histBattle3_historyLessons'): 306, 
   (b'uniqueAchievements', b'histBattle4_battlefield'): 307, 
   (b'uniqueAchievements', b'histBattle4_historyLessons'): 308, 
   (b'uniqueAchievements', b'histBattle5_battlefield'): 491, 
   (b'uniqueAchievements', b'histBattle5_historyLessons'): 492, 
   (b'uniqueAchievements', b'histBattle6_battlefield'): 493, 
   (b'uniqueAchievements', b'histBattle6_historyLessons'): 494, 
   (b'fortBattles', b'xp'): 309, 
   (b'fortBattles', b'battlesCount'): 310, 
   (b'fortBattles', b'wins'): 311, 
   (b'fortBattles', b'winAndSurvived'): 312, 
   (b'fortBattles', b'losses'): 313, 
   (b'fortBattles', b'survivedBattles'): 314, 
   (b'fortBattles', b'frags'): 315, 
   (b'fortBattles', b'frags8p'): 316, 
   (b'fortBattles', b'shots'): 317, 
   (b'fortBattles', b'directHits'): 318, 
   (b'fortBattles', b'spotted'): 319, 
   (b'fortBattles', b'damageDealt'): 320, 
   (b'fortBattles', b'damageReceived'): 321, 
   (b'fortBattles', b'capturePoints'): 322, 
   (b'fortBattles', b'droppedCapturePoints'): 323, 
   (b'fortBattles', b'originalXP'): 324, 
   (b'fortBattles', b'damageAssistedTrack'): 325, 
   (b'fortBattles', b'damageAssistedRadio'): 326, 
   (b'fortBattles', b'directHitsReceived'): 327, 
   (b'fortBattles', b'noDamageDirectHitsReceived'): 328, 
   (b'fortBattles', b'piercingsReceived'): 329, 
   (b'fortBattles', b'explosionHitsReceived'): 330, 
   (b'fortBattles', b'explosionHits'): 331, 
   (b'fortBattles', b'piercings'): 332, 
   (b'fortBattles', b'potentialDamageReceived'): 333, 
   (b'fortBattles', b'damageBlockedByArmor'): 334, 
   (b'fortBattles', b'battlesOnStunningVehicles'): 903, 
   (b'fortBattles', b'stunNum'): 904, 
   (b'fortBattles', b'damageAssistedStun'): 905, 
   (b'maxFortBattles', b'maxXP'): 335, 
   (b'maxFortBattles', b'maxXPVehicle'): 336, 
   (b'maxFortBattles', b'maxFrags'): 337, 
   (b'maxFortBattles', b'maxFragsVehicle'): 338, 
   (b'maxFortBattles', b'maxDamage'): 339, 
   (b'maxFortBattles', b'maxDamageVehicle'): 340, 
   (b'fortSorties', b'xp'): 341, 
   (b'fortSorties', b'battlesCount'): 342, 
   (b'fortSorties', b'wins'): 343, 
   (b'fortSorties', b'winAndSurvived'): 344, 
   (b'fortSorties', b'losses'): 345, 
   (b'fortSorties', b'survivedBattles'): 346, 
   (b'fortSorties', b'frags'): 347, 
   (b'fortSorties', b'frags8p'): 348, 
   (b'fortSorties', b'shots'): 349, 
   (b'fortSorties', b'directHits'): 350, 
   (b'fortSorties', b'spotted'): 351, 
   (b'fortSorties', b'damageDealt'): 352, 
   (b'fortSorties', b'damageReceived'): 353, 
   (b'fortSorties', b'capturePoints'): 354, 
   (b'fortSorties', b'droppedCapturePoints'): 355, 
   (b'fortSorties', b'originalXP'): 356, 
   (b'fortSorties', b'damageAssistedTrack'): 357, 
   (b'fortSorties', b'damageAssistedRadio'): 358, 
   (b'fortSorties', b'directHitsReceived'): 359, 
   (b'fortSorties', b'noDamageDirectHitsReceived'): 360, 
   (b'fortSorties', b'piercingsReceived'): 361, 
   (b'fortSorties', b'explosionHitsReceived'): 362, 
   (b'fortSorties', b'explosionHits'): 363, 
   (b'fortSorties', b'piercings'): 364, 
   (b'fortSorties', b'potentialDamageReceived'): 365, 
   (b'fortSorties', b'damageBlockedByArmor'): 366, 
   (b'fortSorties', b'battlesOnStunningVehicles'): 906, 
   (b'fortSorties', b'stunNum'): 907, 
   (b'fortSorties', b'damageAssistedStun'): 908, 
   (b'maxFortSorties', b'maxXP'): 367, 
   (b'maxFortSorties', b'maxXPVehicle'): 368, 
   (b'maxFortSorties', b'maxFrags'): 369, 
   (b'maxFortSorties', b'maxFragsVehicle'): 370, 
   (b'maxFortSorties', b'maxDamage'): 371, 
   (b'maxFortSorties', b'maxDamageVehicle'): 372, 
   (b'fortBattlesInClan', b'xp'): 373, 
   (b'fortBattlesInClan', b'battlesCount'): 374, 
   (b'fortBattlesInClan', b'wins'): 375, 
   (b'fortBattlesInClan', b'winAndSurvived'): 376, 
   (b'fortBattlesInClan', b'losses'): 377, 
   (b'fortBattlesInClan', b'survivedBattles'): 378, 
   (b'fortBattlesInClan', b'frags'): 379, 
   (b'fortBattlesInClan', b'frags8p'): 380, 
   (b'fortBattlesInClan', b'shots'): 381, 
   (b'fortBattlesInClan', b'directHits'): 382, 
   (b'fortBattlesInClan', b'spotted'): 383, 
   (b'fortBattlesInClan', b'damageDealt'): 384, 
   (b'fortBattlesInClan', b'damageReceived'): 385, 
   (b'fortBattlesInClan', b'capturePoints'): 386, 
   (b'fortBattlesInClan', b'droppedCapturePoints'): 387, 
   (b'fortBattlesInClan', b'originalXP'): 388, 
   (b'fortBattlesInClan', b'damageAssistedTrack'): 389, 
   (b'fortBattlesInClan', b'damageAssistedRadio'): 390, 
   (b'fortBattlesInClan', b'directHitsReceived'): 391, 
   (b'fortBattlesInClan', b'noDamageDirectHitsReceived'): 392, 
   (b'fortBattlesInClan', b'piercingsReceived'): 393, 
   (b'fortBattlesInClan', b'explosionHitsReceived'): 394, 
   (b'fortBattlesInClan', b'explosionHits'): 395, 
   (b'fortBattlesInClan', b'piercings'): 396, 
   (b'fortBattlesInClan', b'potentialDamageReceived'): 397, 
   (b'fortBattlesInClan', b'damageBlockedByArmor'): 398, 
   (b'fortBattlesInClan', b'battlesOnStunningVehicles'): 909, 
   (b'fortBattlesInClan', b'stunNum'): 910, 
   (b'fortBattlesInClan', b'damageAssistedStun'): 911, 
   (b'maxFortBattlesInClan', b'maxXP'): 457, 
   (b'maxFortBattlesInClan', b'maxXPVehicle'): 458, 
   (b'maxFortBattlesInClan', b'maxFrags'): 459, 
   (b'maxFortBattlesInClan', b'maxFragsVehicle'): 460, 
   (b'maxFortBattlesInClan', b'maxDamage'): 461, 
   (b'maxFortBattlesInClan', b'maxDamageVehicle'): 462, 
   (b'fortSortiesInClan', b'xp'): 399, 
   (b'fortSortiesInClan', b'battlesCount'): 400, 
   (b'fortSortiesInClan', b'wins'): 401, 
   (b'fortSortiesInClan', b'winAndSurvived'): 402, 
   (b'fortSortiesInClan', b'losses'): 403, 
   (b'fortSortiesInClan', b'survivedBattles'): 404, 
   (b'fortSortiesInClan', b'frags'): 405, 
   (b'fortSortiesInClan', b'frags8p'): 406, 
   (b'fortSortiesInClan', b'shots'): 407, 
   (b'fortSortiesInClan', b'directHits'): 408, 
   (b'fortSortiesInClan', b'spotted'): 409, 
   (b'fortSortiesInClan', b'damageDealt'): 410, 
   (b'fortSortiesInClan', b'damageReceived'): 411, 
   (b'fortSortiesInClan', b'capturePoints'): 412, 
   (b'fortSortiesInClan', b'droppedCapturePoints'): 413, 
   (b'fortSortiesInClan', b'originalXP'): 414, 
   (b'fortSortiesInClan', b'damageAssistedTrack'): 415, 
   (b'fortSortiesInClan', b'damageAssistedRadio'): 416, 
   (b'fortSortiesInClan', b'directHitsReceived'): 417, 
   (b'fortSortiesInClan', b'noDamageDirectHitsReceived'): 418, 
   (b'fortSortiesInClan', b'piercingsReceived'): 419, 
   (b'fortSortiesInClan', b'explosionHitsReceived'): 420, 
   (b'fortSortiesInClan', b'explosionHits'): 421, 
   (b'fortSortiesInClan', b'piercings'): 422, 
   (b'fortSortiesInClan', b'potentialDamageReceived'): 423, 
   (b'fortSortiesInClan', b'damageBlockedByArmor'): 424, 
   (b'fortSortiesInClan', b'battlesOnStunningVehicles'): 912, 
   (b'fortSortiesInClan', b'stunNum'): 913, 
   (b'fortSortiesInClan', b'damageAssistedStun'): 914, 
   (b'maxFortSortiesInClan', b'maxXP'): 463, 
   (b'maxFortSortiesInClan', b'maxXPVehicle'): 464, 
   (b'maxFortSortiesInClan', b'maxFrags'): 465, 
   (b'maxFortSortiesInClan', b'maxFragsVehicle'): 466, 
   (b'maxFortSortiesInClan', b'maxDamage'): 467, 
   (b'maxFortSortiesInClan', b'maxDamageVehicle'): 468, 
   (b'achievements', b'citadel'): 481, 
   (b'fortAchievements', b'conqueror'): 482, 
   (b'fortAchievements', b'fireAndSword'): 483, 
   (b'fortAchievements', b'crusher'): 484, 
   (b'fortAchievements', b'counterblow'): 485, 
   (b'fortAchievements', b'kampfer'): 486, 
   (b'fortAchievements', b'soldierOfFortune'): 487, 
   (b'clanAchievements', b'medalRotmistrov'): 507, 
   (b'singleAchievements', b'deathTrack'): 533, 
   (b'singleAchievements', b'firstMerit'): 536, 
   (b'singleAchievements', b'tankwomen'): 537, 
   (b'singleAchievements', b'operationWinter'): 588, 
   (b'singleAchievements', b'fallout'): 600, 
   (b'singleAchievements', b'fallout2'): 751, 
   (b'singleAchievements', b'falloutSingleWolf'): 752, 
   (b'singleAchievements', b'falloutPackOfWolfs'): 753, 
   (b'singleAchievements', b'falloutSteelHunter'): 754, 
   (b'singleAchievements', b'falloutAlwaysInLine'): 755, 
   (b'singleAchievements', b'moonSphere'): 862, 
   (b'achievements', b'testartilleryman'): 599, 
   (b'achievements', b'readyForBattleLT'): 538, 
   (b'achievements', b'readyForBattleMT'): 539, 
   (b'achievements', b'readyForBattleHT'): 540, 
   (b'achievements', b'readyForBattleSPG'): 541, 
   (b'achievements', b'readyForBattleATSPG'): 542, 
   (b'achievements', b'readyForBattleALL'): 543, 
   (b'achievements', b'tankwomenProgress'): 544, 
   (b'clubBattles', b'battlesCount'): 577, 
   (b'clubBattles', b'wins'): 578, 
   (b'clubBattles', b'losses'): 579, 
   (b'clubBattles', b'killedVehicles'): 582, 
   (b'clubBattles', b'lostVehicles'): 583, 
   (b'clubBattles', b'capturePoints'): 584, 
   (b'clubBattles', b'droppedCapturePoints'): 585, 
   (b'clubBattles', b'damageDealt'): 586, 
   (b'clubBattles', b'damageReceived'): 587, 
   (b'clubBattles', b'battlesCountInAttack'): 580, 
   (b'clubBattles', b'damageDealtInAttack'): 581, 
   (b'clubBattles', b'damageDealtInDefence'): 590, 
   (b'achievementsRated7x7', b'tacticalAdvantage'): 589, 
   (b'achievementsRated7x7', b'tacticalSkill'): 591, 
   (b'achievementsRated7x7', b'secretOperations'): 592, 
   (b'achievementsRated7x7', b'victoryMarchClubDBID'): 593, 
   (b'achievementsRated7x7', b'victoryMarchSeries'): 594, 
   (b'achievementsRated7x7', b'maxVictoryMarchSeries'): 595, 
   (b'achievementsRated7x7', b'strategicOperations'): 596, 
   (b'singleAchievements', b'victoryMarch'): 597, 
   (b'singleAchievementsRated7x7', b'victoryMarch'): 598, 
   (b'globalMapCommon', b'xp'): 601, 
   (b'globalMapCommon', b'battlesCount'): 602, 
   (b'globalMapCommon', b'wins'): 603, 
   (b'globalMapCommon', b'winAndSurvived'): 604, 
   (b'globalMapCommon', b'losses'): 605, 
   (b'globalMapCommon', b'survivedBattles'): 606, 
   (b'globalMapCommon', b'frags'): 607, 
   (b'globalMapCommon', b'frags8p'): 608, 
   (b'globalMapCommon', b'shots'): 609, 
   (b'globalMapCommon', b'directHits'): 610, 
   (b'globalMapCommon', b'spotted'): 611, 
   (b'globalMapCommon', b'damageDealt'): 612, 
   (b'globalMapCommon', b'damageReceived'): 613, 
   (b'globalMapCommon', b'capturePoints'): 614, 
   (b'globalMapCommon', b'droppedCapturePoints'): 615, 
   (b'globalMapCommon', b'originalXP'): 616, 
   (b'globalMapCommon', b'damageAssistedTrack'): 617, 
   (b'globalMapCommon', b'damageAssistedRadio'): 618, 
   (b'globalMapCommon', b'directHitsReceived'): 619, 
   (b'globalMapCommon', b'noDamageDirectHitsReceived'): 620, 
   (b'globalMapCommon', b'piercingsReceived'): 621, 
   (b'globalMapCommon', b'explosionHitsReceived'): 622, 
   (b'globalMapCommon', b'explosionHits'): 623, 
   (b'globalMapCommon', b'piercings'): 624, 
   (b'globalMapCommon', b'potentialDamageReceived'): 625, 
   (b'globalMapCommon', b'damageBlockedByArmor'): 626, 
   (b'globalMapCommon', b'xpBefore8_9'): 705, 
   (b'globalMapCommon', b'battlesCountBefore8_9'): 706, 
   (b'globalMapCommon', b'battlesCountBefore9_0'): 707, 
   (b'globalMapCommon', b'battlesOnStunningVehicles'): 915, 
   (b'globalMapCommon', b'stunNum'): 916, 
   (b'globalMapCommon', b'damageAssistedStun'): 917, 
   (b'globalMapMiddle', b'xp'): 627, 
   (b'globalMapMiddle', b'battlesCount'): 628, 
   (b'globalMapMiddle', b'wins'): 629, 
   (b'globalMapMiddle', b'winAndSurvived'): 630, 
   (b'globalMapMiddle', b'losses'): 631, 
   (b'globalMapMiddle', b'survivedBattles'): 632, 
   (b'globalMapMiddle', b'frags'): 633, 
   (b'globalMapMiddle', b'frags8p'): 634, 
   (b'globalMapMiddle', b'shots'): 635, 
   (b'globalMapMiddle', b'directHits'): 636, 
   (b'globalMapMiddle', b'spotted'): 637, 
   (b'globalMapMiddle', b'damageDealt'): 638, 
   (b'globalMapMiddle', b'damageReceived'): 639, 
   (b'globalMapMiddle', b'capturePoints'): 640, 
   (b'globalMapMiddle', b'droppedCapturePoints'): 641, 
   (b'globalMapMiddle', b'originalXP'): 642, 
   (b'globalMapMiddle', b'damageAssistedTrack'): 643, 
   (b'globalMapMiddle', b'damageAssistedRadio'): 644, 
   (b'globalMapMiddle', b'directHitsReceived'): 645, 
   (b'globalMapMiddle', b'noDamageDirectHitsReceived'): 646, 
   (b'globalMapMiddle', b'piercingsReceived'): 647, 
   (b'globalMapMiddle', b'explosionHitsReceived'): 648, 
   (b'globalMapMiddle', b'explosionHits'): 649, 
   (b'globalMapMiddle', b'piercings'): 650, 
   (b'globalMapMiddle', b'potentialDamageReceived'): 651, 
   (b'globalMapMiddle', b'damageBlockedByArmor'): 652, 
   (b'globalMapMiddle', b'xpBefore8_9'): 708, 
   (b'globalMapMiddle', b'battlesCountBefore8_9'): 709, 
   (b'globalMapMiddle', b'battlesCountBefore9_0'): 710, 
   (b'globalMapMiddle', b'battlesOnStunningVehicles'): 918, 
   (b'globalMapMiddle', b'stunNum'): 919, 
   (b'globalMapMiddle', b'damageAssistedStun'): 920, 
   (b'globalMapChampion', b'xp'): 653, 
   (b'globalMapChampion', b'battlesCount'): 654, 
   (b'globalMapChampion', b'wins'): 655, 
   (b'globalMapChampion', b'winAndSurvived'): 656, 
   (b'globalMapChampion', b'losses'): 657, 
   (b'globalMapChampion', b'survivedBattles'): 658, 
   (b'globalMapChampion', b'frags'): 659, 
   (b'globalMapChampion', b'frags8p'): 660, 
   (b'globalMapChampion', b'shots'): 661, 
   (b'globalMapChampion', b'directHits'): 662, 
   (b'globalMapChampion', b'spotted'): 663, 
   (b'globalMapChampion', b'damageDealt'): 664, 
   (b'globalMapChampion', b'damageReceived'): 665, 
   (b'globalMapChampion', b'capturePoints'): 666, 
   (b'globalMapChampion', b'droppedCapturePoints'): 667, 
   (b'globalMapChampion', b'originalXP'): 668, 
   (b'globalMapChampion', b'damageAssistedTrack'): 669, 
   (b'globalMapChampion', b'damageAssistedRadio'): 670, 
   (b'globalMapChampion', b'directHitsReceived'): 671, 
   (b'globalMapChampion', b'noDamageDirectHitsReceived'): 672, 
   (b'globalMapChampion', b'piercingsReceived'): 673, 
   (b'globalMapChampion', b'explosionHitsReceived'): 674, 
   (b'globalMapChampion', b'explosionHits'): 675, 
   (b'globalMapChampion', b'piercings'): 676, 
   (b'globalMapChampion', b'potentialDamageReceived'): 677, 
   (b'globalMapChampion', b'damageBlockedByArmor'): 678, 
   (b'globalMapChampion', b'xpBefore8_9'): 711, 
   (b'globalMapChampion', b'battlesCountBefore8_9'): 712, 
   (b'globalMapChampion', b'battlesCountBefore9_0'): 713, 
   (b'globalMapChampion', b'battlesOnStunningVehicles'): 921, 
   (b'globalMapChampion', b'stunNum'): 922, 
   (b'globalMapChampion', b'damageAssistedStun'): 923, 
   (b'globalMapAbsolute', b'xp'): 679, 
   (b'globalMapAbsolute', b'battlesCount'): 680, 
   (b'globalMapAbsolute', b'wins'): 681, 
   (b'globalMapAbsolute', b'winAndSurvived'): 682, 
   (b'globalMapAbsolute', b'losses'): 683, 
   (b'globalMapAbsolute', b'survivedBattles'): 684, 
   (b'globalMapAbsolute', b'frags'): 685, 
   (b'globalMapAbsolute', b'frags8p'): 686, 
   (b'globalMapAbsolute', b'shots'): 687, 
   (b'globalMapAbsolute', b'directHits'): 688, 
   (b'globalMapAbsolute', b'spotted'): 689, 
   (b'globalMapAbsolute', b'damageDealt'): 690, 
   (b'globalMapAbsolute', b'damageReceived'): 691, 
   (b'globalMapAbsolute', b'capturePoints'): 692, 
   (b'globalMapAbsolute', b'droppedCapturePoints'): 693, 
   (b'globalMapAbsolute', b'originalXP'): 694, 
   (b'globalMapAbsolute', b'damageAssistedTrack'): 695, 
   (b'globalMapAbsolute', b'damageAssistedRadio'): 696, 
   (b'globalMapAbsolute', b'directHitsReceived'): 697, 
   (b'globalMapAbsolute', b'noDamageDirectHitsReceived'): 698, 
   (b'globalMapAbsolute', b'piercingsReceived'): 699, 
   (b'globalMapAbsolute', b'explosionHitsReceived'): 700, 
   (b'globalMapAbsolute', b'explosionHits'): 701, 
   (b'globalMapAbsolute', b'piercings'): 702, 
   (b'globalMapAbsolute', b'potentialDamageReceived'): 703, 
   (b'globalMapAbsolute', b'damageBlockedByArmor'): 704, 
   (b'globalMapAbsolute', b'xpBefore8_9'): 714, 
   (b'globalMapAbsolute', b'battlesCountBefore8_9'): 715, 
   (b'globalMapAbsolute', b'battlesCountBefore9_0'): 716, 
   (b'globalMapAbsolute', b'battlesOnStunningVehicles'): 924, 
   (b'globalMapAbsolute', b'stunNum'): 925, 
   (b'globalMapAbsolute', b'damageAssistedStun'): 926, 
   (b'maxGlobalMapCommon', b'maxXP'): 724, 
   (b'maxGlobalMapCommon', b'maxXPVehicle'): 725, 
   (b'maxGlobalMapCommon', b'maxFrags'): 726, 
   (b'maxGlobalMapCommon', b'maxFragsVehicle'): 727, 
   (b'maxGlobalMapCommon', b'maxDamage'): 728, 
   (b'maxGlobalMapCommon', b'maxDamageVehicle'): 729, 
   (b'maxGlobalMapMiddle', b'maxXP'): 730, 
   (b'maxGlobalMapMiddle', b'maxXPVehicle'): 731, 
   (b'maxGlobalMapMiddle', b'maxFrags'): 732, 
   (b'maxGlobalMapMiddle', b'maxFragsVehicle'): 733, 
   (b'maxGlobalMapMiddle', b'maxDamage'): 734, 
   (b'maxGlobalMapMiddle', b'maxDamageVehicle'): 735, 
   (b'maxGlobalMapChampion', b'maxXP'): 736, 
   (b'maxGlobalMapChampion', b'maxXPVehicle'): 737, 
   (b'maxGlobalMapChampion', b'maxFrags'): 738, 
   (b'maxGlobalMapChampion', b'maxFragsVehicle'): 739, 
   (b'maxGlobalMapChampion', b'maxDamage'): 740, 
   (b'maxGlobalMapChampion', b'maxDamageVehicle'): 741, 
   (b'maxGlobalMapAbsolute', b'maxXP'): 742, 
   (b'maxGlobalMapAbsolute', b'maxXPVehicle'): 743, 
   (b'maxGlobalMapAbsolute', b'maxFrags'): 744, 
   (b'maxGlobalMapAbsolute', b'maxFragsVehicle'): 745, 
   (b'maxGlobalMapAbsolute', b'maxDamage'): 746, 
   (b'maxGlobalMapAbsolute', b'maxDamageVehicle'): 747, 
   (b'fallout', b'xp'): 756, 
   (b'fallout', b'battlesCount'): 757, 
   (b'fallout', b'wins'): 758, 
   (b'fallout', b'winAndSurvived'): 759, 
   (b'fallout', b'losses'): 760, 
   (b'fallout', b'survivedBattles'): 761, 
   (b'fallout', b'frags'): 762, 
   (b'fallout', b'frags8p'): 763, 
   (b'fallout', b'shots'): 764, 
   (b'fallout', b'directHits'): 765, 
   (b'fallout', b'spotted'): 766, 
   (b'fallout', b'damageDealt'): 767, 
   (b'fallout', b'damageReceived'): 768, 
   (b'fallout', b'capturePoints'): 769, 
   (b'fallout', b'droppedCapturePoints'): 770, 
   (b'fallout', b'originalXP'): 771, 
   (b'fallout', b'damageAssistedTrack'): 772, 
   (b'fallout', b'damageAssistedRadio'): 773, 
   (b'fallout', b'directHitsReceived'): 774, 
   (b'fallout', b'noDamageDirectHitsReceived'): 775, 
   (b'fallout', b'piercingsReceived'): 776, 
   (b'fallout', b'explosionHitsReceived'): 777, 
   (b'fallout', b'explosionHits'): 778, 
   (b'fallout', b'piercings'): 779, 
   (b'fallout', b'potentialDamageReceived'): 780, 
   (b'fallout', b'damageBlockedByArmor'): 781, 
   (b'fallout', b'winPoints'): 782, 
   (b'fallout', b'flagCapture'): 783, 
   (b'fallout', b'soloFlagCapture'): 784, 
   (b'fallout', b'coins'): 785, 
   (b'fallout', b'avatarDamageDealt'): 786, 
   (b'fallout', b'avatarKills'): 787, 
   (b'fallout', b'resourceAbsorbed'): 788, 
   (b'fallout', b'deathCount'): 789, 
   (b'fallout', b'battlesOnStunningVehicles'): 927, 
   (b'fallout', b'stunNum'): 928, 
   (b'fallout', b'damageAssistedStun'): 929, 
   (b'maxFallout', b'maxXP'): 790, 
   (b'maxFallout', b'maxFrags'): 791, 
   (b'maxFallout', b'maxDamage'): 792, 
   (b'maxFallout', b'maxWinPoints'): 793, 
   (b'maxFallout', b'maxCoins'): 794, 
   (b'maxFallout', b'maxFragsWithAvatar'): 795, 
   (b'maxFallout', b'maxDamageWithAvatar'): 796, 
   (b'falloutAchievements', b'shoulderToShoulder'): 850, 
   (b'falloutAchievements', b'aloneInTheField'): 851, 
   (b'falloutAchievements', b'fallenFlags'): 852, 
   (b'falloutAchievements', b'effectiveSupport'): 853, 
   (b'falloutAchievements', b'falloutDieHard'): 854, 
   (b'falloutAchievements', b'stormLord'): 855, 
   (b'falloutAchievements', b'winnerLaurels'): 856, 
   (b'falloutAchievements', b'predator'): 857, 
   (b'falloutAchievements', b'unreachable'): 858, 
   (b'falloutAchievements', b'champion'): 859, 
   (b'falloutAchievements', b'bannerman'): 860, 
   (b'falloutAchievements', b'deleted'): 861, 
   (b'singleAchievements', b'markIProtector'): 877, 
   (b'singleAchievements', b'markIBaseProtector'): 878, 
   (b'achievements', b'markIBomberman'): 879, 
   (b'achievements', b'markIRepairer'): 880, 
   (b'achievements', b'markI100Years'): 881, 
   (b'singleAchievements', b'xmasTreeBronze'): 882, 
   (b'singleAchievements', b'xmasTreeSilver'): 883, 
   (b'singleAchievements', b'xmasTreeGold'): 884, 
   (b'ranked', b'xp'): 934, 
   (b'ranked', b'battlesCount'): 935, 
   (b'ranked', b'wins'): 936, 
   (b'ranked', b'winAndSurvived'): 937, 
   (b'ranked', b'losses'): 938, 
   (b'ranked', b'survivedBattles'): 939, 
   (b'ranked', b'frags'): 940, 
   (b'ranked', b'frags8p'): 941, 
   (b'ranked', b'shots'): 942, 
   (b'ranked', b'directHits'): 943, 
   (b'ranked', b'spotted'): 944, 
   (b'ranked', b'damageDealt'): 945, 
   (b'ranked', b'damageReceived'): 946, 
   (b'ranked', b'capturePoints'): 947, 
   (b'ranked', b'droppedCapturePoints'): 948, 
   (b'ranked', b'originalXP'): 949, 
   (b'ranked', b'damageAssistedTrack'): 950, 
   (b'ranked', b'damageAssistedRadio'): 951, 
   (b'ranked', b'directHitsReceived'): 952, 
   (b'ranked', b'noDamageDirectHitsReceived'): 953, 
   (b'ranked', b'piercingsReceived'): 954, 
   (b'ranked', b'explosionHitsReceived'): 955, 
   (b'ranked', b'explosionHits'): 956, 
   (b'ranked', b'piercings'): 957, 
   (b'ranked', b'potentialDamageReceived'): 958, 
   (b'ranked', b'damageBlockedByArmor'): 959, 
   (b'ranked', b'battlesOnStunningVehicles'): 960, 
   (b'ranked', b'stunNum'): 961, 
   (b'ranked', b'damageAssistedStun'): 962, 
   (b'ranked', b'playedBonusBattles'): 1476, 
   (b'maxRanked', b'maxXP'): 963, 
   (b'maxRanked', b'maxXPVehicle'): 964, 
   (b'maxRanked', b'maxFrags'): 965, 
   (b'maxRanked', b'maxFragsVehicle'): 966, 
   (b'maxRanked', b'maxDamage'): 967, 
   (b'maxRanked', b'maxDamageVehicle'): 968, 
   (b'singleAchievements', b'rankedBattlesPioneer'): 1106, 
   (b'a30x30', b'xp'): 1107, 
   (b'a30x30', b'battlesCount'): 1108, 
   (b'a30x30', b'wins'): 1109, 
   (b'a30x30', b'winAndSurvived'): 1110, 
   (b'a30x30', b'losses'): 1111, 
   (b'a30x30', b'survivedBattles'): 1112, 
   (b'a30x30', b'frags'): 1113, 
   (b'a30x30', b'frags8p'): 1114, 
   (b'a30x30', b'shots'): 1115, 
   (b'a30x30', b'directHits'): 1116, 
   (b'a30x30', b'spotted'): 1117, 
   (b'a30x30', b'damageDealt'): 1118, 
   (b'a30x30', b'damageReceived'): 1119, 
   (b'a30x30', b'capturePoints'): 1120, 
   (b'a30x30', b'droppedCapturePoints'): 1121, 
   (b'a30x30', b'originalXP'): 1124, 
   (b'a30x30', b'damageAssistedTrack'): 1125, 
   (b'a30x30', b'damageAssistedRadio'): 1126, 
   (b'a30x30', b'directHitsReceived'): 1127, 
   (b'a30x30', b'noDamageDirectHitsReceived'): 1128, 
   (b'a30x30', b'piercingsReceived'): 1129, 
   (b'a30x30', b'explosionHitsReceived'): 1130, 
   (b'a30x30', b'explosionHits'): 1131, 
   (b'a30x30', b'piercings'): 1132, 
   (b'a30x30', b'potentialDamageReceived'): 1133, 
   (b'a30x30', b'damageBlockedByArmor'): 1134, 
   (b'a30x30', b'battlesOnStunningVehicles'): 1135, 
   (b'a30x30', b'stunNum'): 1136, 
   (b'a30x30', b'damageAssistedStun'): 1137, 
   (b'max30x30', b'maxXP'): 1139, 
   (b'max30x30', b'maxXPVehicle'): 1140, 
   (b'max30x30', b'maxFrags'): 1141, 
   (b'max30x30', b'maxFragsVehicle'): 1142, 
   (b'max30x30', b'maxDamage'): 1143, 
   (b'max30x30', b'maxDamageVehicle'): 1144, 
   (b'singleAchievements', b'HE17A1'): 1150, 
   (b'singleAchievements', b'HE17A2'): 1151, 
   (b'singleAchievements', b'HE17A3'): 1152, 
   (b'singleAchievements', b'NY18A1'): 1153, 
   (b'singleAchievements', b'NY18A2'): 1154, 
   (b'singleAchievements', b'NY18A3'): 1155, 
   (b'singleAchievements', b'rankedBattlesHero'): 1156, 
   (b'singleAchievements', b'rankedBattlesSeasonOne'): 1157, 
   (b'epicBattle', b'xp'): 1158, 
   (b'epicBattle', b'battlesCount'): 1159, 
   (b'epicBattle', b'wins'): 1160, 
   (b'epicBattle', b'winAndSurvived'): 1161, 
   (b'epicBattle', b'losses'): 1162, 
   (b'epicBattle', b'survivedBattles'): 1163, 
   (b'epicBattle', b'frags'): 1164, 
   (b'epicBattle', b'frags8p'): 1165, 
   (b'epicBattle', b'shots'): 1166, 
   (b'epicBattle', b'directHits'): 1167, 
   (b'epicBattle', b'spotted'): 1168, 
   (b'epicBattle', b'damageDealt'): 1169, 
   (b'epicBattle', b'damageReceived'): 1170, 
   (b'epicBattle', b'capturePoints'): 1171, 
   (b'epicBattle', b'droppedCapturePoints'): 1172, 
   (b'epicBattle', b'originalXP'): 1173, 
   (b'epicBattle', b'damageAssistedTrack'): 1174, 
   (b'epicBattle', b'damageAssistedRadio'): 1175, 
   (b'epicBattle', b'directHitsReceived'): 1176, 
   (b'epicBattle', b'noDamageDirectHitsReceived'): 1177, 
   (b'epicBattle', b'piercingsReceived'): 1178, 
   (b'epicBattle', b'explosionHitsReceived'): 1179, 
   (b'epicBattle', b'explosionHits'): 1180, 
   (b'epicBattle', b'piercings'): 1181, 
   (b'epicBattle', b'potentialDamageReceived'): 1182, 
   (b'epicBattle', b'damageBlockedByArmor'): 1183, 
   (b'epicBattle', b'battlesOnStunningVehicles'): 1184, 
   (b'epicBattle', b'stunNum'): 1185, 
   (b'epicBattle', b'damageAssistedStun'): 1186, 
   (b'epicBattle', b'deathCount'): 1187, 
   (b'maxEpicBattle', b'maxXP'): 1188, 
   (b'maxEpicBattle', b'maxXPVehicle'): 1189, 
   (b'maxEpicBattle', b'maxFrags'): 1190, 
   (b'maxEpicBattle', b'maxFragsVehicle'): 1191, 
   (b'maxEpicBattle', b'maxDamage'): 1192, 
   (b'maxEpicBattle', b'maxDamageVehicle'): 1193, 
   (b'epicBattleAchievements', b'occupyingForce'): 1194, 
   (b'epicBattleAchievements', b'ironShield'): 1195, 
   (b'epicBattleAchievements', b'generalOfTheArmy'): 1196, 
   (b'epicBattleAchievements', b'supremeGun'): 1197, 
   (b'epicBattleAchievements', b'smallArmy'): 1198, 
   (b'epicBattleAchievements', b'frontlineMedal'): 1199, 
   (b'achievements', b'rankedBattlesHeroProgress'): 1200, 
   (b'singleAchievements', b'FE18Universal'): 1201, 
   (b'singleAchievements', b'FE18Collection1'): 1202, 
   (b'singleAchievements', b'FE18Collection2'): 1203, 
   (b'singleAchievements', b'FE18Collection3'): 1204, 
   (b'singleAchievements', b'FE18OpenRegistration'): 1205, 
   (b'singleAchievements', b'FE18OpenPlayOff'): 1206, 
   (b'singleAchievements', b'FE18OpenFinalStage'): 1207, 
   (b'singleAchievements', b'FE18OpenFirstPlace'): 1208, 
   (b'achievements', b'FE18ClosedStage'): 1209, 
   (b'achievements', b'FE18SoloStriker'): 1210, 
   (b'achievements', b'FE18SoloMidfielder'): 1211, 
   (b'achievements', b'FE18SoloDefender'): 1212, 
   (b'singleAchievements', b'medalKursk'): 1213, 
   (b'singleAchievements', b'newMeritPM2'): 1214, 
   (b'achievements', b'readyForBattleAllianceUSSR'): 1215, 
   (b'achievements', b'readyForBattleAllianceGermany'): 1216, 
   (b'achievements', b'readyForBattleAllianceUSA'): 1217, 
   (b'achievements', b'readyForBattleAllianceFrance'): 1218, 
   (b'achievements', b'superTesterVeteran'): 1219, 
   (b'singleAchievements', b'streamersEventUsha'): 1220, 
   (b'singleAchievements', b'streamersEventJove'): 1221, 
   (b'singleAchievements', b'streamersEventAmway921'): 1222, 
   (b'singleAchievements', b'streamersEventLeBwA'): 1223, 
   (b'singleAchievements', b'twitchPrime'): 1224, 
   (b'singleAchievements', b'alphaTester'): 1225, 
   (b'singleAchievements', b'betaTester'): 1226, 
   (b'singleAchievements', b'10YearsOfService'): 1227, 
   (b'singleAchievements', b'09YearsOfService'): 1228, 
   (b'singleAchievements', b'08YearsOfService'): 1229, 
   (b'singleAchievements', b'07YearsOfService'): 1230, 
   (b'singleAchievements', b'06YearsOfService'): 1231, 
   (b'singleAchievements', b'05YearsOfService'): 1232, 
   (b'singleAchievements', b'04YearsOfService'): 1233, 
   (b'singleAchievements', b'03YearsOfService'): 1234, 
   (b'singleAchievements', b'02YearsOfService'): 1235, 
   (b'singleAchievements', b'01YearsOfService'): 1236, 
   (b'singleAchievements', b'NY19A1'): 1237, 
   (b'singleAchievements', b'NY19A2'): 1238, 
   (b'singleAchievements', b'NY19A3'): 1239, 
   (b'achievements', b'RP2018firstmed'): 1240, 
   (b'achievements', b'RP2018secondmed'): 1241, 
   (b'achievements', b'RP2018thirdmed'): 1242, 
   (b'achievements', b'RP2018sergeant'): 1243, 
   (b'achievements', b'RP2018sergeantCounter'): 1486, 
   (b'singleAchievements', b'epicBattle1'): 1244, 
   (b'singleAchievements', b'epicBattle2'): 1245, 
   (b'singleAchievements', b'epicBattle3'): 1246, 
   (b'singleAchievements', b'epicBattle4'): 1247, 
   (b'achievements', b'rankedDivisionFighter'): 1248, 
   (b'achievements', b'rankedStayingPower'): 1249, 
   (b'rankedSeason1', b'xp'): 1250, 
   (b'rankedSeason1', b'battlesCount'): 1251, 
   (b'rankedSeason1', b'wins'): 1252, 
   (b'rankedSeason1', b'winAndSurvived'): 1253, 
   (b'rankedSeason1', b'losses'): 1254, 
   (b'rankedSeason1', b'survivedBattles'): 1255, 
   (b'rankedSeason1', b'frags'): 1256, 
   (b'rankedSeason1', b'frags8p'): 1257, 
   (b'rankedSeason1', b'shots'): 1258, 
   (b'rankedSeason1', b'directHits'): 1259, 
   (b'rankedSeason1', b'spotted'): 1260, 
   (b'rankedSeason1', b'damageDealt'): 1261, 
   (b'rankedSeason1', b'damageReceived'): 1262, 
   (b'rankedSeason1', b'capturePoints'): 1263, 
   (b'rankedSeason1', b'droppedCapturePoints'): 1264, 
   (b'rankedSeason1', b'originalXP'): 1265, 
   (b'rankedSeason1', b'damageAssistedTrack'): 1266, 
   (b'rankedSeason1', b'damageAssistedRadio'): 1267, 
   (b'rankedSeason1', b'directHitsReceived'): 1268, 
   (b'rankedSeason1', b'noDamageDirectHitsReceived'): 1269, 
   (b'rankedSeason1', b'piercingsReceived'): 1270, 
   (b'rankedSeason1', b'explosionHitsReceived'): 1271, 
   (b'rankedSeason1', b'explosionHits'): 1272, 
   (b'rankedSeason1', b'piercings'): 1273, 
   (b'rankedSeason1', b'potentialDamageReceived'): 1274, 
   (b'rankedSeason1', b'damageBlockedByArmor'): 1275, 
   (b'rankedSeason1', b'battlesOnStunningVehicles'): 1276, 
   (b'rankedSeason1', b'stunNum'): 1277, 
   (b'rankedSeason1', b'damageAssistedStun'): 1278, 
   (b'rankedSeason1', b'playedBonusBattles'): 1477, 
   (b'rankedSeason2', b'xp'): 1279, 
   (b'rankedSeason2', b'battlesCount'): 1280, 
   (b'rankedSeason2', b'wins'): 1281, 
   (b'rankedSeason2', b'winAndSurvived'): 1282, 
   (b'rankedSeason2', b'losses'): 1283, 
   (b'rankedSeason2', b'survivedBattles'): 1284, 
   (b'rankedSeason2', b'frags'): 1285, 
   (b'rankedSeason2', b'frags8p'): 1286, 
   (b'rankedSeason2', b'shots'): 1287, 
   (b'rankedSeason2', b'directHits'): 1288, 
   (b'rankedSeason2', b'spotted'): 1289, 
   (b'rankedSeason2', b'damageDealt'): 1290, 
   (b'rankedSeason2', b'damageReceived'): 1291, 
   (b'rankedSeason2', b'capturePoints'): 1292, 
   (b'rankedSeason2', b'droppedCapturePoints'): 1293, 
   (b'rankedSeason2', b'originalXP'): 1294, 
   (b'rankedSeason2', b'damageAssistedTrack'): 1295, 
   (b'rankedSeason2', b'damageAssistedRadio'): 1296, 
   (b'rankedSeason2', b'directHitsReceived'): 1297, 
   (b'rankedSeason2', b'noDamageDirectHitsReceived'): 1298, 
   (b'rankedSeason2', b'piercingsReceived'): 1299, 
   (b'rankedSeason2', b'explosionHitsReceived'): 1300, 
   (b'rankedSeason2', b'explosionHits'): 1301, 
   (b'rankedSeason2', b'piercings'): 1302, 
   (b'rankedSeason2', b'potentialDamageReceived'): 1303, 
   (b'rankedSeason2', b'damageBlockedByArmor'): 1304, 
   (b'rankedSeason2', b'battlesOnStunningVehicles'): 1305, 
   (b'rankedSeason2', b'stunNum'): 1306, 
   (b'rankedSeason2', b'damageAssistedStun'): 1307, 
   (b'rankedSeason2', b'playedBonusBattles'): 1478, 
   (b'rankedSeason3', b'xp'): 1308, 
   (b'rankedSeason3', b'battlesCount'): 1309, 
   (b'rankedSeason3', b'wins'): 1310, 
   (b'rankedSeason3', b'winAndSurvived'): 1311, 
   (b'rankedSeason3', b'losses'): 1312, 
   (b'rankedSeason3', b'survivedBattles'): 1313, 
   (b'rankedSeason3', b'frags'): 1314, 
   (b'rankedSeason3', b'frags8p'): 1315, 
   (b'rankedSeason3', b'shots'): 1316, 
   (b'rankedSeason3', b'directHits'): 1317, 
   (b'rankedSeason3', b'spotted'): 1318, 
   (b'rankedSeason3', b'damageDealt'): 1319, 
   (b'rankedSeason3', b'damageReceived'): 1320, 
   (b'rankedSeason3', b'capturePoints'): 1321, 
   (b'rankedSeason3', b'droppedCapturePoints'): 1322, 
   (b'rankedSeason3', b'originalXP'): 1323, 
   (b'rankedSeason3', b'damageAssistedTrack'): 1324, 
   (b'rankedSeason3', b'damageAssistedRadio'): 1325, 
   (b'rankedSeason3', b'directHitsReceived'): 1326, 
   (b'rankedSeason3', b'noDamageDirectHitsReceived'): 1327, 
   (b'rankedSeason3', b'piercingsReceived'): 1328, 
   (b'rankedSeason3', b'explosionHitsReceived'): 1329, 
   (b'rankedSeason3', b'explosionHits'): 1330, 
   (b'rankedSeason3', b'piercings'): 1331, 
   (b'rankedSeason3', b'potentialDamageReceived'): 1332, 
   (b'rankedSeason3', b'damageBlockedByArmor'): 1333, 
   (b'rankedSeason3', b'battlesOnStunningVehicles'): 1334, 
   (b'rankedSeason3', b'stunNum'): 1335, 
   (b'rankedSeason3', b'damageAssistedStun'): 1336, 
   (b'rankedSeason3', b'playedBonusBattles'): 1479, 
   (b'maxRankedSeason1', b'maxXP'): 1337, 
   (b'maxRankedSeason1', b'maxXPVehicle'): 1338, 
   (b'maxRankedSeason1', b'maxFrags'): 1339, 
   (b'maxRankedSeason1', b'maxFragsVehicle'): 1340, 
   (b'maxRankedSeason1', b'maxDamage'): 1341, 
   (b'maxRankedSeason1', b'maxDamageVehicle'): 1342, 
   (b'maxRankedSeason2', b'maxXP'): 1343, 
   (b'maxRankedSeason2', b'maxXPVehicle'): 1344, 
   (b'maxRankedSeason2', b'maxFrags'): 1345, 
   (b'maxRankedSeason2', b'maxFragsVehicle'): 1346, 
   (b'maxRankedSeason2', b'maxDamage'): 1347, 
   (b'maxRankedSeason2', b'maxDamageVehicle'): 1348, 
   (b'maxRankedSeason3', b'maxXP'): 1349, 
   (b'maxRankedSeason3', b'maxXPVehicle'): 1350, 
   (b'maxRankedSeason3', b'maxFrags'): 1351, 
   (b'maxRankedSeason3', b'maxFragsVehicle'): 1352, 
   (b'maxRankedSeason3', b'maxDamage'): 1353, 
   (b'maxRankedSeason3', b'maxDamageVehicle'): 1354, 
   (b'rankedArchive', b'xp'): 1355, 
   (b'rankedArchive', b'battlesCount'): 1356, 
   (b'rankedArchive', b'wins'): 1357, 
   (b'rankedArchive', b'winAndSurvived'): 1358, 
   (b'rankedArchive', b'losses'): 1359, 
   (b'rankedArchive', b'survivedBattles'): 1360, 
   (b'rankedArchive', b'frags'): 1361, 
   (b'rankedArchive', b'frags8p'): 1362, 
   (b'rankedArchive', b'shots'): 1363, 
   (b'rankedArchive', b'directHits'): 1364, 
   (b'rankedArchive', b'spotted'): 1365, 
   (b'rankedArchive', b'damageDealt'): 1366, 
   (b'rankedArchive', b'damageReceived'): 1367, 
   (b'rankedArchive', b'capturePoints'): 1368, 
   (b'rankedArchive', b'droppedCapturePoints'): 1369, 
   (b'rankedArchive', b'originalXP'): 1370, 
   (b'rankedArchive', b'damageAssistedTrack'): 1371, 
   (b'rankedArchive', b'damageAssistedRadio'): 1372, 
   (b'rankedArchive', b'directHitsReceived'): 1373, 
   (b'rankedArchive', b'noDamageDirectHitsReceived'): 1374, 
   (b'rankedArchive', b'piercingsReceived'): 1375, 
   (b'rankedArchive', b'explosionHitsReceived'): 1376, 
   (b'rankedArchive', b'explosionHits'): 1377, 
   (b'rankedArchive', b'piercings'): 1378, 
   (b'rankedArchive', b'potentialDamageReceived'): 1379, 
   (b'rankedArchive', b'damageBlockedByArmor'): 1380, 
   (b'rankedArchive', b'battlesOnStunningVehicles'): 1381, 
   (b'rankedArchive', b'stunNum'): 1382, 
   (b'rankedArchive', b'damageAssistedStun'): 1383, 
   (b'rankedArchive', b'playedBonusBattles'): 1480, 
   (b'maxRankedArchive', b'maxXP'): 1384, 
   (b'maxRankedArchive', b'maxXPVehicle'): 1385, 
   (b'maxRankedArchive', b'maxFrags'): 1386, 
   (b'maxRankedArchive', b'maxFragsVehicle'): 1387, 
   (b'maxRankedArchive', b'maxDamage'): 1388, 
   (b'maxRankedArchive', b'maxDamageVehicle'): 1389, 
   (b'singleAchievements', b'DdaymarathonMedal'): 1390, 
   (b'singleAchievements', b'twitchPrime2'): 1391, 
   (b'singleAchievements', b'twitchPrime3'): 1392, 
   (b'singleAchievements', b'se12019Medal'): 1393, 
   (b'singleAchievements', b'Fest19Collection1'): 1394, 
   (b'singleAchievements', b'Fest19Collection2'): 1395, 
   (b'singleAchievements', b'Fest19Collection3'): 1396, 
   (b'singleAchievements', b'twitchPrime4'): 1397, 
   (b'achievements', b'BR2019Top1Solo'): 1398, 
   (b'achievements', b'BR2019Top1Squad'): 1399, 
   (b'singleAchievements', b'BR2019Title25'): 1400, 
   (b'singleAchievements', b'BR2019Title15'): 1401, 
   (b'singleAchievements', b'BR2019Title5'): 1402, 
   (b'singleAchievements', b'october19'): 1403, 
   (b'singleAchievements', b'Fest19Racer'): 1404, 
   (b'racing2019Achievements', b'successfulFinish'): 1405, 
   (b'racing2019Achievements', b'invader'): 1406, 
   (b'racing2019Achievements', b'shooter'): 1407, 
   (b'racing2019Achievements', b'alwaysFirst'): 1408, 
   (b'racing2019Achievements', b'winnerShooter'): 1409, 
   (b'racing2019Achievements', b'winnerSniper'): 1410, 
   (b'singleAchievements', b'Fest19Offspring'): 1411, 
   (b'achievements', b'superTesterVeteranCross'): 1412, 
   (b'singleAchievements', b'november19'): 1413, 
   (b'singleAchievements', b'december19'): 1414, 
   (b'singleAchievements', b'NY20A1'): 1415, 
   (b'singleAchievements', b'NY20A2'): 1416, 
   (b'singleAchievements', b'NY20A3'): 1417, 
   (b'singleAchievements', b'january20'): 1418, 
   (b'singleAchievements', b'february20'): 1420, 
   (b'singleAchievements', b'medalBobLebwa'): 1421, 
   (b'singleAchievements', b'medalBobYusha'): 1422, 
   (b'singleAchievements', b'medalBobAmway921'): 1423, 
   (b'singleAchievements', b'medalBobKorbenDallas'): 1424, 
   (b'singleAchievements', b'medalBobMailand'): 1425, 
   (b'singleAchievements', b'medalBobSkill4ltu'): 1426, 
   (b'singleAchievements', b'medalBobDezgamez'): 1427, 
   (b'singleAchievements', b'medalBobAwesomeEpicGuys'): 1428, 
   (b'singleAchievements', b'medalBobTigers'): 1429, 
   (b'singleAchievements', b'medalBobDragons'): 1430, 
   (b'achievements', b'rankedDivisionCounter'): 1431, 
   (b'achievements', b'rankedStayingCounter'): 1432, 
   (b'singleAchievements', b'march20'): 1433, 
   (b'singleAchievements', b'bootcampMedal'): 1434, 
   (b'singleAchievements', b'BattlePassCommonPr_1'): 1435, 
   (b'achievements', b'collectorVehicleStrg'): 1437, 
   (b'achievements', b'collectorVehicle'): 1438, 
   (b'achievements', b'collectorVehicle0'): 1439, 
   (b'achievements', b'collectorVehicle1'): 1440, 
   (b'achievements', b'collectorVehicle2'): 1441, 
   (b'achievements', b'collectorVehicle3'): 1442, 
   (b'achievements', b'collectorVehicle4'): 1443, 
   (b'achievements', b'collectorVehicle5'): 1444, 
   (b'achievements', b'collectorVehicle6'): 1445, 
   (b'achievements', b'collectorVehicle7'): 1446, 
   (b'achievements', b'collectorVehicle8'): 1447, 
   (b'achievements', b'collectorVehicle9'): 1448, 
   (b'achievements', b'collectorVehicle10'): 1449, 
   (b'achievements', b'collectorVehicle11'): 1450, 
   (b'achievements', b'collectorVehicle12'): 1451, 
   (b'achievements', b'collectorVehicle13'): 1452, 
   (b'achievements', b'collectorVehicle14'): 1453, 
   (b'singleAchievements', b'TenYearsCountdownParticipation'): 1454, 
   (b'achievements', b'TenYearsCountdownStageMedal'): 1455, 
   (b'singleAchievements', b'se2020Medal'): 1456, 
   (b'achievements', b'marksOfMasteryCount1'): 1457, 
   (b'achievements', b'marksOfMasteryCount2'): 1458, 
   (b'achievements', b'marksOfMasteryCount3'): 1459, 
   (b'achievements', b'marksOfMasteryCount4'): 1460, 
   (b'singleAchievements', b'june20'): 1461, 
   (b'singleAchievements', b'BattlePassCommonPr_2'): 1462, 
   (b'singleAchievements', b'TenYearsCountdownSPGEventMedal'): 1463, 
   (b'singleAchievements', b'TenYearsCountdownBrawlMedal'): 1464, 
   (b'singleAchievements', b'dedicationMedal1'): 1465, 
   (b'singleAchievements', b'dedicationMedal2'): 1466, 
   (b'singleAchievements', b'dedicationMedal3'): 1467, 
   (b'singleAchievements', b'dedicationMedal4'): 1468, 
   (b'singleAchievements', b'betaTester_cn'): 1469, 
   (b'singleAchievements', b'BigAnniversaryMedal_CN'): 1470, 
   (b'singleAchievements', b'september20'): 1471, 
   (b'singleAchievements', b'BattlePassCommonPr_3'): 1472, 
   (b'achievements', b'wtHunterWins'): 1473, 
   (b'achievements', b'wtBossWins'): 1474, 
   (b'achievements', b'wtSpecBossDefeat'): 1475, 
   (b'singleAchievements', b'hw2019Medal'): 1481, 
   (b'singleAchievements', b'hw2019Medal1'): 1482, 
   (b'singleAchievements', b'hw2019Medal2'): 1483, 
   (b'singleAchievements', b'hw2019Medal3'): 1484, 
   (b'singleAchievements', b'october20'): 1485, 
   (b'singleAchievements', b'NY21_AtmsphrLevel'): 1487, 
   (b'singleAchievements', b'NY21_CelebChallenge'): 1488, 
   (b'singleAchievements', b'january21'): 1489, 
   (b'singleAchievements', b'bob2021Lebwa_ru'): 1490, 
   (b'singleAchievements', b'bob2021Yusha_ru'): 1491, 
   (b'singleAchievements', b'bob2021Amway921_ru'): 1492, 
   (b'singleAchievements', b'bob2021KorbenDallas_ru'): 1493, 
   (b'singleAchievements', b'bob2021NearYou_ru'): 1494, 
   (b'singleAchievements', b'bob2021EvilGranny_ru'): 1495, 
   (b'singleAchievements', b'bob2021Vspishka_ru'): 1496, 
   (b'singleAchievements', b'bob2021Inspirer_ru'): 1497, 
   (b'singleAchievements', b'bob2021Circon_eu'): 1498, 
   (b'singleAchievements', b'bob2021Dakillzor_eu'): 1499, 
   (b'singleAchievements', b'bob2021NewMulti2k_eu'): 1500, 
   (b'singleAchievements', b'bob2021Orzanel_eu'): 1501, 
   (b'singleAchievements', b'bob2021Cabbagemechanic_na'): 1502, 
   (b'singleAchievements', b'bob2021TragicLoss_na'): 1503, 
   (b'singleAchievements', b'bob2021CmdrAF_na'): 1504, 
   (b'singleAchievements', b'bob2021MasterTortoise_apac'): 1505, 
   (b'singleAchievements', b'bob2021SummerTiger_apac'): 1506, 
   (b'singleAchievements', b'bob2021Maharlika_apac'): 1507, 
   (b'singleAchievements', b'february21'): 1508, 
   (b'singleAchievements', b'BattlePassCommonPr_4'): 1509, 
   (b'singleAchievements', b'march21'): 1510, 
   (b'singleAchievements', b'april21'): 1511, 
   (b'singleAchievements', b'gagarin21'): 1512, 
   (b'singleAchievements', b'may21'): 1513, 
   (b'singleAchievements', b'june21'): 1514, 
   (b'ranked_10x10', b'xp'): 1515, 
   (b'ranked_10x10', b'battlesCount'): 1516, 
   (b'ranked_10x10', b'wins'): 1517, 
   (b'ranked_10x10', b'winAndSurvived'): 1518, 
   (b'ranked_10x10', b'losses'): 1519, 
   (b'ranked_10x10', b'survivedBattles'): 1520, 
   (b'ranked_10x10', b'frags'): 1521, 
   (b'ranked_10x10', b'frags8p'): 1522, 
   (b'ranked_10x10', b'shots'): 1523, 
   (b'ranked_10x10', b'directHits'): 1524, 
   (b'ranked_10x10', b'spotted'): 1525, 
   (b'ranked_10x10', b'damageDealt'): 1526, 
   (b'ranked_10x10', b'damageReceived'): 1527, 
   (b'ranked_10x10', b'capturePoints'): 1528, 
   (b'ranked_10x10', b'droppedCapturePoints'): 1529, 
   (b'ranked_10x10', b'originalXP'): 1530, 
   (b'ranked_10x10', b'damageAssistedTrack'): 1531, 
   (b'ranked_10x10', b'damageAssistedRadio'): 1532, 
   (b'ranked_10x10', b'directHitsReceived'): 1533, 
   (b'ranked_10x10', b'noDamageDirectHitsReceived'): 1534, 
   (b'ranked_10x10', b'piercingsReceived'): 1535, 
   (b'ranked_10x10', b'explosionHitsReceived'): 1536, 
   (b'ranked_10x10', b'explosionHits'): 1537, 
   (b'ranked_10x10', b'piercings'): 1538, 
   (b'ranked_10x10', b'potentialDamageReceived'): 1539, 
   (b'ranked_10x10', b'damageBlockedByArmor'): 1540, 
   (b'ranked_10x10', b'battlesOnStunningVehicles'): 1541, 
   (b'ranked_10x10', b'stunNum'): 1542, 
   (b'ranked_10x10', b'damageAssistedStun'): 1543, 
   (b'ranked_10x10', b'playedBonusBattles'): 1544, 
   (b'maxRanked_10x10', b'maxXP'): 1545, 
   (b'maxRanked_10x10', b'maxXPVehicle'): 1546, 
   (b'maxRanked_10x10', b'maxFrags'): 1547, 
   (b'maxRanked_10x10', b'maxFragsVehicle'): 1548, 
   (b'maxRanked_10x10', b'maxDamage'): 1549, 
   (b'maxRanked_10x10', b'maxDamageVehicle'): 1550, 
   (b'singleAchievements', b'BattlePassCommonPr_5'): 1552, 
   (b'singleAchievements', b'mapboxSeason1'): 1553, 
   (b'singleAchievements', b'mapboxSeason2'): 1554, 
   (b'singleAchievements', b'mapboxSeason3'): 1555, 
   (b'singleAchievements', b'july21'): 1556, 
   (b'singleAchievements', b'august21'): 1557, 
   (b'singleAchievements', b'BattlePassCommonPr_6'): 1558, 
   (b'singleAchievements', b'september21'): 1559, 
   (b'achievements', b'wtxHunterWins'): 1560, 
   (b'achievements', b'wtxBossWins'): 1561, 
   (b'achievements', b'wtxSpecBossDefeat'): 1562, 
   (b'steamAchievements', b'steamBattleCredits'): 1563, 
   (b'steamAchievements', b'steamLittleSavingsMedal'): 1564, 
   (b'steamAchievements', b'steamMintedCoinMedal'): 1565, 
   (b'steamAchievements', b'steamKingMidasMedal'): 1566, 
   (b'steamAchievements', b'steamBattleXP'): 1567, 
   (b'steamAchievements', b'steamGoodStudentMedal'): 1568, 
   (b'steamAchievements', b'steamBattleHardenedMedal'): 1569, 
   (b'steamAchievements', b'steamExperienceMedal'): 1570, 
   (b'steamAchievements', b'steamFreeXP'): 1571, 
   (b'steamAchievements', b'steamHandyMedal'): 1572, 
   (b'steamAchievements', b'steamUniversalResourceMedal'): 1573, 
   (b'steamAchievements', b'steamPowerKnowledgeMedal'): 1574, 
   (b'steamAchievements', b'steamSuchWorkMedal'): 1575, 
   (b'steamAchievements', b'steamNothingPersonalMedal'): 1576, 
   (b'steamAchievements', b'steamTheBeginningMedal'): 1577, 
   (b'steamAchievements', b'steamMasteryMarks'): 1578, 
   (b'steamAchievements', b'steamGetMaxMedal'): 1579, 
   (b'steamAchievements', b'steamThreeCheersMedal'): 1580, 
   (b'steamAchievements', b'steamGoldenFiveMedal'): 1581, 
   (b'steamAchievements', b'steamNotPerfectMedal'): 1582, 
   (b'steamAchievements', b'steamForWarriorMedal'): 1583, 
   (b'steamAchievements', b'steamForSteelWallMedal'): 1584, 
   (b'steamAchievements', b'steamForBonecrusherMedal'): 1585, 
   (b'steamAchievements', b'steamOrderMedal'): 1586, 
   (b'steamAchievements', b'steamSpottedMedal'): 1587, 
   (b'steamAchievements', b'steamFighterMedal'): 1588, 
   (b'steamAchievements', b'steamBasePoints'): 1589, 
   (b'steamAchievements', b'steamBasePointsMedal'): 1590, 
   (b'steamAchievements', b'steamHardCharacter'): 1591, 
   (b'steamAchievements', b'steamHardCharacterMedal'): 1592, 
   (b'steamAchievements', b'steamMedium'): 1593, 
   (b'steamAchievements', b'steamMediumMedal'): 1594, 
   (b'steamAchievements', b'steamATSPG'): 1595, 
   (b'steamAchievements', b'steamATSPGMedal'): 1596, 
   (b'steamAchievements', b'steamDieHardMedal'): 1597, 
   (b'steamAchievements', b'steamDestroyerMedal'): 1598, 
   (b'steamAchievements', b'steamMediumPerformanceMedal'): 1599, 
   (b'steamAchievements', b'steamReconnoiter'): 1600, 
   (b'steamAchievements', b'steamReconnoiterMedal'): 1601, 
   (b'steamAchievements', b'steamPotentialStun'): 1602, 
   (b'steamAchievements', b'steamPotentialStunMedal'): 1603, 
   (b'steamAchievements', b'steamMileage'): 1604, 
   (b'steamAchievements', b'steamMileageMedal'): 1605, 
   (b'steamAchievements', b'steamHorizonSupportMedal'): 1606, 
   (b'steamAchievements', b'steamSmallSupportMedal'): 1607, 
   (b'steamAchievements', b'steamBreakThrough'): 1608, 
   (b'steamAchievements', b'steamBreakThroughMedal'): 1609, 
   (b'steamAchievements', b'steamStop'): 1610, 
   (b'steamAchievements', b'steamStopMedal'): 1611, 
   (b'steamAchievements', b'steamRandomFightMedal'): 1612, 
   (b'steamAchievements', b'steamMainGunMedal'): 1613, 
   (b'steamAchievements', b'steamShootToKillMedal'): 1614, 
   (b'steamAchievements', b'steamBruteForceMedal'): 1615, 
   (b'steamAchievements', b'steamGuerrillaMedal'): 1616, 
   (b'steamAchievements', b'steamImpenetrableMedal'): 1617, 
   (b'steamAchievements', b'steamTurnOffMedal'): 1618, 
   (b'steamAchievements', b'steamRadioMedal'): 1619, 
   (b'steamAchievements', b'steamLastHeroMedal'): 1620, 
   (b'steamAchievements', b'steamTopLeague'): 1621, 
   (b'steamAchievements', b'steamTopLeagueMedal'): 1622, 
   (b'steamAchievements', b'steamBootcampMedal'): 1623, 
   (b'steamAchievements', b'steamBriefingMedal'): 1624, 
   (b'steamAchievements', b'steamGetTankLevel5Medal'): 1625, 
   (b'steamAchievements', b'steamGetTankLevel6Medal'): 1626, 
   (b'steamAchievements', b'steamGetTankLevel7Medal'): 1627, 
   (b'steamAchievements', b'steamGetTankLevel8Medal'): 1628, 
   (b'steamAchievements', b'steamGetTankLevel9Medal'): 1629, 
   (b'steamAchievements', b'steamGetTankLevel10Medal'): 1630, 
   (b'steamAchievements', b'steamDoPotapovQuestMedal'): 1631, 
   (b'steamAchievements', b'steamDoAllBranchPotapovQuestMedal'): 1632, 
   (b'steamAchievements', b'steamDoOperationMedal'): 1633, 
   (b'steamAchievements', b'steamEquipTypeMedal'): 1634, 
   (b'steamAchievements', b'steamShellTypeMedal'): 1635, 
   (b'steamAchievements', b'steamSpotted'): 1636, 
   (b'steamAchievements', b'steamFrags'): 1637, 
   (b'steamAchievements', b'steamBattleHeroes'): 1638, 
   (b'achievements', b'whiteTiger2012'): 1639, 
   (b'singleAchievements', b'october21'): 1640, 
   (b'singleAchievements', b'hw2021Medal1'): 1641, 
   (b'singleAchievements', b'hw2021Medal2'): 1642, 
   (b'singleAchievements', b'november21'): 1643, 
   (b'singleAchievements', b'11YearsOfService'): 1644, 
   (b'singleAchievements', b'NY22_AtmsphrLevel'): 1645, 
   (b'singleAchievements', b'NY22_CelebChallenge'): 1646, 
   (b'singleAchievements', b'december21'): 1647, 
   (b'achievements', b'lunarNY2022Progression'): 1648, 
   (b'singleAchievements', b'BattlePassCommonPr_7'): 1649, 
   (b'achievements', b'oowTankmanWins'): 1650, 
   (b'achievements', b'oowStrategistWins'): 1651, 
   (b'achievements', b'oowCompetetiveWin'): 1652, 
   (b'singleAchievements', b'oowCBTParticipant'): 1653, 
   (b'achievements', b'mapboxUniversal'): 1654, 
   (b'singleAchievements', b'june22'): 1655, 
   (b'achievements', b'wclTournamentParticipant'): 1656, 
   (b'achievements', b'wclParticipant'): 1657, 
   (b'singleAchievements', b'BattlePassCommonPr_8'): 1658, 
   (b'singleAchievements', b'BattlePassCommonPr_8ru'): 1659, 
   (b'singleAchievements', b'BattlePassCommonPr_8quest'): 1660, 
   (b'singleAchievements', b'july22'): 1661, 
   (b'singleAchievements', b'august22'): 1662, 
   (b'singleAchievements', b'BattlePassCommonPr_9'): 1663, 
   (b'singleAchievements', b'september22'): 1664, 
   (b'singleAchievements', b'october22'): 1665, 
   (b'singleAchievements', b'november22'): 1666, 
   (b'singleAchievements', b'december22'): 1667, 
   (b'singleAchievements', b'january23'): 1668, 
   (b'singleAchievements', b'february23'): 1669, 
   (b'singleAchievements', b'march23'): 1670, 
   (b'singleAchievements', b'april23'): 1671, 
   (b'singleAchievements', b'may23'): 1672, 
   (b'singleAchievements', b'june23'): 1673, 
   (b'singleAchievements', b'july23'): 1674, 
   (b'singleAchievements', b'august23'): 1675, 
   (b'achievements', b'wt2022HunterWins'): 1676, 
   (b'achievements', b'wt2022BossWins'): 1677, 
   (b'achievements', b'wt2022SpecBossDefeat'): 1678, 
   (b'comp7Season1', b'xp'): 1679, 
   (b'comp7Season1', b'battlesCount'): 1680, 
   (b'comp7Season1', b'wins'): 1681, 
   (b'comp7Season1', b'winAndSurvived'): 1682, 
   (b'comp7Season1', b'losses'): 1683, 
   (b'comp7Season1', b'survivedBattles'): 1684, 
   (b'comp7Season1', b'frags'): 1685, 
   (b'comp7Season1', b'shots'): 1686, 
   (b'comp7Season1', b'directHits'): 1687, 
   (b'comp7Season1', b'spotted'): 1688, 
   (b'comp7Season1', b'damageDealt'): 1689, 
   (b'comp7Season1', b'damageReceived'): 1690, 
   (b'comp7Season1', b'capturePoints'): 1691, 
   (b'comp7Season1', b'droppedCapturePoints'): 1692, 
   (b'comp7Season1', b'originalXP'): 1693, 
   (b'comp7Season1', b'damageAssistedTrack'): 1694, 
   (b'comp7Season1', b'damageAssistedRadio'): 1695, 
   (b'comp7Season1', b'directHitsReceived'): 1696, 
   (b'comp7Season1', b'noDamageDirectHitsReceived'): 1697, 
   (b'comp7Season1', b'piercingsReceived'): 1698, 
   (b'comp7Season1', b'explosionHitsReceived'): 1699, 
   (b'comp7Season1', b'explosionHits'): 1700, 
   (b'comp7Season1', b'piercings'): 1701, 
   (b'comp7Season1', b'potentialDamageReceived'): 1702, 
   (b'comp7Season1', b'damageBlockedByArmor'): 1703, 
   (b'comp7Season1', b'battlesOnStunningVehicles'): 1704, 
   (b'comp7Season1', b'stunNum'): 1705, 
   (b'comp7Season1', b'damageAssistedStun'): 1706, 
   (b'comp7Season1', b'winSeries'): 1707, 
   (b'comp7Season1', b'squadWinSeries'): 1708, 
   (b'comp7Season1', b'comp7PrestigePoints'): 1709, 
   (b'comp7Season1', b'roleSkillUsed'): 1710, 
   (b'comp7Season1', b'healthRepair'): 1711, 
   (b'comp7Season1', b'poiCapturable'): 1712, 
   (b'maxComp7Season1', b'maxXP'): 1713, 
   (b'maxComp7Season1', b'maxXPVehicle'): 1714, 
   (b'maxComp7Season1', b'maxFrags'): 1715, 
   (b'maxComp7Season1', b'maxFragsVehicle'): 1716, 
   (b'maxComp7Season1', b'maxDamage'): 1717, 
   (b'maxComp7Season1', b'maxDamageVehicle'): 1718, 
   (b'maxComp7Season1', b'maxComp7PrestigePoints'): 1719, 
   (b'maxComp7Season1', b'maxComp7PrestigePointsVehicle'): 1720, 
   (b'maxComp7Season1', b'maxEquipmentDamageDealt'): 1721, 
   (b'maxComp7Season1', b'maxEquipmentDamageDealtVehicle'): 1722, 
   (b'maxComp7Season1', b'maxHealthRepair'): 1723, 
   (b'maxComp7Season1', b'maxHealthRepairVehicle'): 1724, 
   (b'maxComp7Season1', b'maxWinSeries'): 1725, 
   (b'maxComp7Season1', b'maxSquadWinSeries'): 1726, 
   (b'singleAchievements', b'comp7Season1'): 1728, 
   (b'singleAchievements', b'hw2022Medal01'): 1729, 
   (b'singleAchievements', b'hw2022Medal02'): 1730, 
   (b'singleAchievements', b'12YearsOfService'): 1731, 
   (b'singleAchievements', b'NY23_AtmsphrLevel'): 1732, 
   (b'singleAchievements', b'NY23_CelebChallenge'): 1733, 
   (b'singleAchievements', b'BattlePassCommonPr_NY23'): 1734, 
   (b'singleAchievements', b'BattlePassCommonPr_10'): 1735, 
   (b'comp7Season2', b'xp'): 1736, 
   (b'comp7Season2', b'battlesCount'): 1737, 
   (b'comp7Season2', b'wins'): 1738, 
   (b'comp7Season2', b'winAndSurvived'): 1739, 
   (b'comp7Season2', b'losses'): 1740, 
   (b'comp7Season2', b'survivedBattles'): 1741, 
   (b'comp7Season2', b'frags'): 1742, 
   (b'comp7Season2', b'shots'): 1743, 
   (b'comp7Season2', b'directHits'): 1744, 
   (b'comp7Season2', b'spotted'): 1745, 
   (b'comp7Season2', b'damageDealt'): 1746, 
   (b'comp7Season2', b'damageReceived'): 1747, 
   (b'comp7Season2', b'capturePoints'): 1748, 
   (b'comp7Season2', b'droppedCapturePoints'): 1749, 
   (b'comp7Season2', b'originalXP'): 1750, 
   (b'comp7Season2', b'damageAssistedTrack'): 1751, 
   (b'comp7Season2', b'damageAssistedRadio'): 1752, 
   (b'comp7Season2', b'directHitsReceived'): 1753, 
   (b'comp7Season2', b'noDamageDirectHitsReceived'): 1754, 
   (b'comp7Season2', b'piercingsReceived'): 1755, 
   (b'comp7Season2', b'explosionHitsReceived'): 1756, 
   (b'comp7Season2', b'explosionHits'): 1757, 
   (b'comp7Season2', b'piercings'): 1758, 
   (b'comp7Season2', b'potentialDamageReceived'): 1759, 
   (b'comp7Season2', b'damageBlockedByArmor'): 1760, 
   (b'comp7Season2', b'battlesOnStunningVehicles'): 1761, 
   (b'comp7Season2', b'stunNum'): 1762, 
   (b'comp7Season2', b'damageAssistedStun'): 1763, 
   (b'comp7Season2', b'winSeries'): 1764, 
   (b'comp7Season2', b'squadWinSeries'): 1765, 
   (b'comp7Season2', b'comp7PrestigePoints'): 1766, 
   (b'comp7Season2', b'roleSkillUsed'): 1767, 
   (b'comp7Season2', b'healthRepair'): 1768, 
   (b'comp7Season2', b'poiCapturable'): 1769, 
   (b'maxComp7Season2', b'maxXP'): 1770, 
   (b'maxComp7Season2', b'maxXPVehicle'): 1771, 
   (b'maxComp7Season2', b'maxFrags'): 1772, 
   (b'maxComp7Season2', b'maxFragsVehicle'): 1773, 
   (b'maxComp7Season2', b'maxDamage'): 1774, 
   (b'maxComp7Season2', b'maxDamageVehicle'): 1775, 
   (b'maxComp7Season2', b'maxComp7PrestigePoints'): 1776, 
   (b'maxComp7Season2', b'maxComp7PrestigePointsVehicle'): 1777, 
   (b'maxComp7Season2', b'maxEquipmentDamageDealt'): 1778, 
   (b'maxComp7Season2', b'maxEquipmentDamageDealtVehicle'): 1779, 
   (b'maxComp7Season2', b'maxHealthRepair'): 1780, 
   (b'maxComp7Season2', b'maxHealthRepairVehicle'): 1781, 
   (b'maxComp7Season2', b'maxWinSeries'): 1782, 
   (b'maxComp7Season2', b'maxSquadWinSeries'): 1783, 
   (b'singleAchievements', b'comp7_2023_1'): 1785, 
   (b'singleAchievements', b'Cosmic_MartianStalker'): 1786, 
   (b'singleAchievements', b'Cosmic_SpaceTrace'): 1787, 
   (b'max15x15', b'maxAssisted'): 1788, 
   (b'max15x15', b'maxAssistedVehicle'): 1789, 
   (b'max15x15', b'maxDamageBlockedByArmor'): 1790, 
   (b'max15x15', b'maxDamageBlockedByArmorVehicle'): 1791, 
   (b'singleAchievements', b'BattlePassCommonPr_11'): 1792, 
   (b'singleAchievements', b'september23'): 1793, 
   (b'singleAchievements', b'december23'): 1794, 
   (b'singleAchievements', b'january24'): 1795, 
   (b'singleAchievements', b'february24'): 1796, 
   (b'singleAchievements', b'march24'): 1797, 
   (b'singleAchievements', b'prime_gaming_reserved_18'): 1798, 
   (b'singleAchievements', b'prime_gaming_reserved_19'): 1799, 
   (b'singleAchievements', b'prime_gaming_reserved_20'): 1800, 
   (b'singleAchievements', b'prime_gaming_reserved_21'): 1801, 
   (b'singleAchievements', b'prime_gaming_reserved_22'): 1802, 
   (b'singleAchievements', b'prime_gaming_reserved_23'): 1803, 
   (b'singleAchievements', b'prime_gaming_reserved_24'): 1804, 
   (b'singleAchievements', b'onboardingMedal'): 1805, 
   (b'singleAchievements', b'BattlePassCommonPr_12'): 1806, 
   (b'comp7Season1', b'superSquadBattlesCount'): 1807, 
   (b'comp7Season1', b'superSquadWins'): 1808, 
   (b'comp7Season2', b'superSquadBattlesCount'): 1809, 
   (b'comp7Season2', b'superSquadWins'): 1810, 
   (b'comp7Season3', b'xp'): 1811, 
   (b'comp7Season3', b'battlesCount'): 1812, 
   (b'comp7Season3', b'wins'): 1813, 
   (b'comp7Season3', b'winAndSurvived'): 1814, 
   (b'comp7Season3', b'losses'): 1815, 
   (b'comp7Season3', b'survivedBattles'): 1816, 
   (b'comp7Season3', b'frags'): 1817, 
   (b'comp7Season3', b'shots'): 1818, 
   (b'comp7Season3', b'directHits'): 1819, 
   (b'comp7Season3', b'spotted'): 1820, 
   (b'comp7Season3', b'damageDealt'): 1821, 
   (b'comp7Season3', b'damageReceived'): 1822, 
   (b'comp7Season3', b'capturePoints'): 1823, 
   (b'comp7Season3', b'droppedCapturePoints'): 1824, 
   (b'comp7Season3', b'originalXP'): 1825, 
   (b'comp7Season3', b'damageAssistedTrack'): 1826, 
   (b'comp7Season3', b'damageAssistedRadio'): 1827, 
   (b'comp7Season3', b'directHitsReceived'): 1828, 
   (b'comp7Season3', b'noDamageDirectHitsReceived'): 1829, 
   (b'comp7Season3', b'piercingsReceived'): 1830, 
   (b'comp7Season3', b'explosionHitsReceived'): 1831, 
   (b'comp7Season3', b'explosionHits'): 1832, 
   (b'comp7Season3', b'piercings'): 1833, 
   (b'comp7Season3', b'potentialDamageReceived'): 1834, 
   (b'comp7Season3', b'damageBlockedByArmor'): 1835, 
   (b'comp7Season3', b'battlesOnStunningVehicles'): 1836, 
   (b'comp7Season3', b'stunNum'): 1837, 
   (b'comp7Season3', b'damageAssistedStun'): 1838, 
   (b'comp7Season3', b'winSeries'): 1839, 
   (b'comp7Season3', b'squadWinSeries'): 1840, 
   (b'comp7Season3', b'comp7PrestigePoints'): 1841, 
   (b'comp7Season3', b'roleSkillUsed'): 1842, 
   (b'comp7Season3', b'healthRepair'): 1843, 
   (b'comp7Season3', b'poiCapturable'): 1844, 
   (b'comp7Season3', b'superSquadBattlesCount'): 1845, 
   (b'comp7Season3', b'superSquadWins'): 1846, 
   (b'maxComp7Season3', b'maxXP'): 1847, 
   (b'maxComp7Season3', b'maxXPVehicle'): 1848, 
   (b'maxComp7Season3', b'maxFrags'): 1849, 
   (b'maxComp7Season3', b'maxFragsVehicle'): 1850, 
   (b'maxComp7Season3', b'maxDamage'): 1851, 
   (b'maxComp7Season3', b'maxDamageVehicle'): 1852, 
   (b'maxComp7Season3', b'maxComp7PrestigePoints'): 1853, 
   (b'maxComp7Season3', b'maxComp7PrestigePointsVehicle'): 1854, 
   (b'maxComp7Season3', b'maxEquipmentDamageDealt'): 1855, 
   (b'maxComp7Season3', b'maxEquipmentDamageDealtVehicle'): 1856, 
   (b'maxComp7Season3', b'maxHealthRepair'): 1857, 
   (b'maxComp7Season3', b'maxHealthRepairVehicle'): 1858, 
   (b'maxComp7Season3', b'maxWinSeries'): 1859, 
   (b'maxComp7Season3', b'maxSquadWinSeries'): 1860, 
   (b'singleAchievements', b'comp7_3_1'): 1862, 
   (b'comp7ArchiveGriffin', b'xp'): 1863, 
   (b'comp7ArchiveGriffin', b'battlesCount'): 1864, 
   (b'comp7ArchiveGriffin', b'wins'): 1865, 
   (b'comp7ArchiveGriffin', b'winAndSurvived'): 1866, 
   (b'comp7ArchiveGriffin', b'losses'): 1867, 
   (b'comp7ArchiveGriffin', b'survivedBattles'): 1868, 
   (b'comp7ArchiveGriffin', b'frags'): 1869, 
   (b'comp7ArchiveGriffin', b'shots'): 1870, 
   (b'comp7ArchiveGriffin', b'directHits'): 1871, 
   (b'comp7ArchiveGriffin', b'spotted'): 1872, 
   (b'comp7ArchiveGriffin', b'damageDealt'): 1873, 
   (b'comp7ArchiveGriffin', b'damageReceived'): 1874, 
   (b'comp7ArchiveGriffin', b'capturePoints'): 1875, 
   (b'comp7ArchiveGriffin', b'droppedCapturePoints'): 1876, 
   (b'comp7ArchiveGriffin', b'originalXP'): 1877, 
   (b'comp7ArchiveGriffin', b'damageAssistedTrack'): 1878, 
   (b'comp7ArchiveGriffin', b'damageAssistedRadio'): 1879, 
   (b'comp7ArchiveGriffin', b'directHitsReceived'): 1880, 
   (b'comp7ArchiveGriffin', b'noDamageDirectHitsReceived'): 1881, 
   (b'comp7ArchiveGriffin', b'piercingsReceived'): 1882, 
   (b'comp7ArchiveGriffin', b'explosionHitsReceived'): 1883, 
   (b'comp7ArchiveGriffin', b'explosionHits'): 1884, 
   (b'comp7ArchiveGriffin', b'piercings'): 1885, 
   (b'comp7ArchiveGriffin', b'potentialDamageReceived'): 1886, 
   (b'comp7ArchiveGriffin', b'damageBlockedByArmor'): 1887, 
   (b'comp7ArchiveGriffin', b'battlesOnStunningVehicles'): 1888, 
   (b'comp7ArchiveGriffin', b'stunNum'): 1889, 
   (b'comp7ArchiveGriffin', b'damageAssistedStun'): 1890, 
   (b'comp7ArchiveGriffin', b'winSeries'): 1891, 
   (b'comp7ArchiveGriffin', b'squadWinSeries'): 1892, 
   (b'comp7ArchiveGriffin', b'comp7PrestigePoints'): 1893, 
   (b'comp7ArchiveGriffin', b'roleSkillUsed'): 1894, 
   (b'comp7ArchiveGriffin', b'healthRepair'): 1895, 
   (b'comp7ArchiveGriffin', b'poiCapturable'): 1896, 
   (b'comp7ArchiveGriffin', b'superSquadBattlesCount'): 1897, 
   (b'comp7ArchiveGriffin', b'superSquadWins'): 1898, 
   (b'maxComp7ArchiveGriffin', b'maxXP'): 1899, 
   (b'maxComp7ArchiveGriffin', b'maxXPVehicle'): 1900, 
   (b'maxComp7ArchiveGriffin', b'maxFrags'): 1901, 
   (b'maxComp7ArchiveGriffin', b'maxFragsVehicle'): 1902, 
   (b'maxComp7ArchiveGriffin', b'maxDamage'): 1903, 
   (b'maxComp7ArchiveGriffin', b'maxDamageVehicle'): 1904, 
   (b'maxComp7ArchiveGriffin', b'maxComp7PrestigePoints'): 1905, 
   (b'maxComp7ArchiveGriffin', b'maxComp7PrestigePointsVehicle'): 1906, 
   (b'maxComp7ArchiveGriffin', b'maxEquipmentDamageDealt'): 1907, 
   (b'maxComp7ArchiveGriffin', b'maxEquipmentDamageDealtVehicle'): 1908, 
   (b'maxComp7ArchiveGriffin', b'maxHealthRepair'): 1909, 
   (b'maxComp7ArchiveGriffin', b'maxHealthRepairVehicle'): 1910, 
   (b'maxComp7ArchiveGriffin', b'maxWinSeries'): 1911, 
   (b'maxComp7ArchiveGriffin', b'maxSquadWinSeries'): 1912, 
   (b'achievements', b'wt2023HunterWins'): 1914, 
   (b'achievements', b'wt2023BossWins'): 1915, 
   (b'achievements', b'wt2023MaxPlasma'): 1916, 
   (b'singleAchievements', b'hw2023Medal'): 1917, 
   (b'singleAchievements', b'BattlePassCommonPr_12extra'): 1918, 
   (b'singleAchievements', b'13YearsOfService'): 1919, 
   (b'singleAchievements', b'NY24_CelebChallenge'): 1920, 
   (b'singleAchievements', b'NY24_AtmsphrLevel'): 1921, 
   (b'singleAchievements', b'comp7_3_2'): 1922, 
   (b'singleAchievements', b'BattlePassCommonPr_NY24'): 1923, 
   (b'singleAchievements', b'BattlePassCommonPr_13'): 1924, 
   (b'singleAchievements', b'comp7_3_3'): 1925, 
   (b'singleAchievements', b'comp7_3_yearly_iron'): 1926, 
   (b'singleAchievements', b'comp7_3_yearly_bronze'): 1927, 
   (b'singleAchievements', b'comp7_3_yearly_silver'): 1928, 
   (b'singleAchievements', b'comp7_3_yearly_gold'): 1929, 
   (b'singleAchievements', b'comp7_3_yearly_champion'): 1930, 
   (b'singleAchievements', b'comp7_3_yearly_legend'): 1931, 
   (b'singleAchievements', b'Cosmic_StarTrekCrew'): 1932, 
   (b'singleAchievements', b'Cosmic_LiveLongAndProsper'): 1933, 
   (b'singleAchievements', b'Cosmic_KlingonValor'): 1934, 
   (b'singleAchievements', b'BattlePassCommonPr_14'): 1935, 
   (b'singleAchievements', b'dDayFighter'): 1938, 
   (b'singleAchievements', b'BattlePassCommonPr_15'): 1939, 
   (b'singleAchievements', b'comp7_4_1'): 1940, 
   (b'singleAchievements', b'comp7_4_2'): 1941, 
   (b'singleAchievements', b'comp7_4_3'): 1942, 
   (b'singleAchievements', b'comp7_4_yearly_iron'): 1943, 
   (b'singleAchievements', b'comp7_4_yearly_bronze'): 1944, 
   (b'singleAchievements', b'comp7_4_yearly_silver'): 1945, 
   (b'singleAchievements', b'comp7_4_yearly_gold'): 1946, 
   (b'singleAchievements', b'comp7_4_yearly_champion'): 1947, 
   (b'singleAchievements', b'comp7_4_yearly_legend'): 1948, 
   (b'comp7ArchivePegasus', b'xp'): 1949, 
   (b'comp7ArchivePegasus', b'battlesCount'): 1950, 
   (b'comp7ArchivePegasus', b'wins'): 1951, 
   (b'comp7ArchivePegasus', b'winAndSurvived'): 1952, 
   (b'comp7ArchivePegasus', b'losses'): 1953, 
   (b'comp7ArchivePegasus', b'survivedBattles'): 1954, 
   (b'comp7ArchivePegasus', b'frags'): 1955, 
   (b'comp7ArchivePegasus', b'shots'): 1956, 
   (b'comp7ArchivePegasus', b'directHits'): 1957, 
   (b'comp7ArchivePegasus', b'spotted'): 1958, 
   (b'comp7ArchivePegasus', b'damageDealt'): 1959, 
   (b'comp7ArchivePegasus', b'damageReceived'): 1960, 
   (b'comp7ArchivePegasus', b'capturePoints'): 1961, 
   (b'comp7ArchivePegasus', b'droppedCapturePoints'): 1962, 
   (b'comp7ArchivePegasus', b'originalXP'): 1963, 
   (b'comp7ArchivePegasus', b'damageAssistedTrack'): 1964, 
   (b'comp7ArchivePegasus', b'damageAssistedRadio'): 1965, 
   (b'comp7ArchivePegasus', b'directHitsReceived'): 1966, 
   (b'comp7ArchivePegasus', b'noDamageDirectHitsReceived'): 1967, 
   (b'comp7ArchivePegasus', b'piercingsReceived'): 1968, 
   (b'comp7ArchivePegasus', b'explosionHitsReceived'): 1969, 
   (b'comp7ArchivePegasus', b'explosionHits'): 1970, 
   (b'comp7ArchivePegasus', b'piercings'): 1971, 
   (b'comp7ArchivePegasus', b'potentialDamageReceived'): 1972, 
   (b'comp7ArchivePegasus', b'damageBlockedByArmor'): 1973, 
   (b'comp7ArchivePegasus', b'battlesOnStunningVehicles'): 1974, 
   (b'comp7ArchivePegasus', b'stunNum'): 1975, 
   (b'comp7ArchivePegasus', b'damageAssistedStun'): 1976, 
   (b'comp7ArchivePegasus', b'winSeries'): 1977, 
   (b'comp7ArchivePegasus', b'squadWinSeries'): 1978, 
   (b'comp7ArchivePegasus', b'comp7PrestigePoints'): 1979, 
   (b'comp7ArchivePegasus', b'roleSkillUsed'): 1980, 
   (b'comp7ArchivePegasus', b'healthRepair'): 1981, 
   (b'comp7ArchivePegasus', b'poiCapturable'): 1982, 
   (b'comp7ArchivePegasus', b'superSquadBattlesCount'): 1983, 
   (b'comp7ArchivePegasus', b'superSquadWins'): 1984, 
   (b'maxComp7ArchivePegasus', b'maxXP'): 1985, 
   (b'maxComp7ArchivePegasus', b'maxXPVehicle'): 1986, 
   (b'maxComp7ArchivePegasus', b'maxFrags'): 1987, 
   (b'maxComp7ArchivePegasus', b'maxFragsVehicle'): 1988, 
   (b'maxComp7ArchivePegasus', b'maxDamage'): 1989, 
   (b'maxComp7ArchivePegasus', b'maxDamageVehicle'): 1990, 
   (b'maxComp7ArchivePegasus', b'maxComp7PrestigePoints'): 1991, 
   (b'maxComp7ArchivePegasus', b'maxComp7PrestigePointsVehicle'): 1992, 
   (b'maxComp7ArchivePegasus', b'maxEquipmentDamageDealt'): 1993, 
   (b'maxComp7ArchivePegasus', b'maxEquipmentDamageDealtVehicle'): 1994, 
   (b'maxComp7ArchivePegasus', b'maxHealthRepair'): 1995, 
   (b'maxComp7ArchivePegasus', b'maxHealthRepairVehicle'): 1996, 
   (b'maxComp7ArchivePegasus', b'maxWinSeries'): 1997, 
   (b'maxComp7ArchivePegasus', b'maxSquadWinSeries'): 1998, 
   (b'achievements', b'wt2024HunterWins'): 2000, 
   (b'achievements', b'wt2024BossWins'): 2001, 
   (b'achievements', b'wt2024HunterWinsEpic'): 2002, 
   (b'achievements', b'mapboxClimateExpert'): 2003, 
   (b'singleAchievements', b'hw2024Medal'): 2004, 
   (b'singleAchievements', b'BattlePassCommonPr_15extra'): 2005, 
   (b'singleAchievements', b'NY25_AtmsphrLevel'): 2006, 
   (b'singleAchievements', b'NY25_CelebChallenge'): 2007, 
   (b'singleAchievements', b'14YearsOfService'): 2008, 
   (b'singleAchievements', b'BattlePassCommonPr_NY25'): 2009, 
   (b'singleAchievements', b'BattlePassCommonPr_16'): 2010, 
   (b'singleAchievements', b'BattlePassCommonPr_17'): 2011, 
   (b'singleAchievements', b'BattlePassCommonPr_17extra_1'): 2012, 
   (b'singleAchievements', b'BattlePassCommonPr_17extra_2'): 2013, 
   (b'singleAchievements', b'BattlePassCommonPr_17extra_3'): 2014, 
   (b'singleAchievements', b'BattlePassCommonPr_18'): 2015, 
   (b'singleAchievements', b'BattlePassCommonPr_18extra_1'): 2016, 
   (b'singleAchievements', b'BattlePassCommonPr_18extra_2'): 2017, 
   (b'singleAchievements', b'BattlePassCommonPr_NY26'): 2018, 
   (b'singleAchievements', b'vDayHero'): 2021, 
   (b'singleAchievements', b'ls2025Medal'): 2022, 
   (b'singleAchievements', b'wot15thAnniversary'): 2024, 
   (b'singleAchievements', b'wot15thAnniversaryElite'): 2025, 
   (b'singleAchievements', b'meritPM3'): 2026, 
   (b'achievements', b'readyForBattleAssault'): 2027, 
   (b'achievements', b'readyForBattleSniper'): 2028, 
   (b'achievements', b'readyForBattleSupport'): 2029, 
   (b'comp7ArchiveManticore', b'xp'): 2030, 
   (b'comp7ArchiveManticore', b'battlesCount'): 2031, 
   (b'comp7ArchiveManticore', b'wins'): 2032, 
   (b'comp7ArchiveManticore', b'winAndSurvived'): 2033, 
   (b'comp7ArchiveManticore', b'losses'): 2034, 
   (b'comp7ArchiveManticore', b'survivedBattles'): 2035, 
   (b'comp7ArchiveManticore', b'frags'): 2036, 
   (b'comp7ArchiveManticore', b'shots'): 2037, 
   (b'comp7ArchiveManticore', b'directHits'): 2038, 
   (b'comp7ArchiveManticore', b'spotted'): 2039, 
   (b'comp7ArchiveManticore', b'damageDealt'): 2040, 
   (b'comp7ArchiveManticore', b'damageReceived'): 2041, 
   (b'comp7ArchiveManticore', b'capturePoints'): 2042, 
   (b'comp7ArchiveManticore', b'droppedCapturePoints'): 2043, 
   (b'comp7ArchiveManticore', b'originalXP'): 2044, 
   (b'comp7ArchiveManticore', b'damageAssistedTrack'): 2045, 
   (b'comp7ArchiveManticore', b'damageAssistedRadio'): 2046, 
   (b'comp7ArchiveManticore', b'directHitsReceived'): 2047, 
   (b'comp7ArchiveManticore', b'noDamageDirectHitsReceived'): 2048, 
   (b'comp7ArchiveManticore', b'piercingsReceived'): 2049, 
   (b'comp7ArchiveManticore', b'explosionHitsReceived'): 2050, 
   (b'comp7ArchiveManticore', b'explosionHits'): 2051, 
   (b'comp7ArchiveManticore', b'piercings'): 2052, 
   (b'comp7ArchiveManticore', b'potentialDamageReceived'): 2053, 
   (b'comp7ArchiveManticore', b'damageBlockedByArmor'): 2054, 
   (b'comp7ArchiveManticore', b'battlesOnStunningVehicles'): 2055, 
   (b'comp7ArchiveManticore', b'stunNum'): 2056, 
   (b'comp7ArchiveManticore', b'damageAssistedStun'): 2057, 
   (b'comp7ArchiveManticore', b'winSeries'): 2058, 
   (b'comp7ArchiveManticore', b'squadWinSeries'): 2059, 
   (b'comp7ArchiveManticore', b'comp7PrestigePoints'): 2060, 
   (b'comp7ArchiveManticore', b'roleSkillUsed'): 2061, 
   (b'comp7ArchiveManticore', b'healthRepair'): 2062, 
   (b'comp7ArchiveManticore', b'poiCapturable'): 2063, 
   (b'comp7ArchiveManticore', b'superSquadBattlesCount'): 2064, 
   (b'comp7ArchiveManticore', b'superSquadWins'): 2065, 
   (b'maxComp7ArchiveManticore', b'maxXP'): 2066, 
   (b'maxComp7ArchiveManticore', b'maxXPVehicle'): 2067, 
   (b'maxComp7ArchiveManticore', b'maxFrags'): 2068, 
   (b'maxComp7ArchiveManticore', b'maxFragsVehicle'): 2069, 
   (b'maxComp7ArchiveManticore', b'maxDamage'): 2070, 
   (b'maxComp7ArchiveManticore', b'maxDamageVehicle'): 2071, 
   (b'maxComp7ArchiveManticore', b'maxComp7PrestigePoints'): 2072, 
   (b'maxComp7ArchiveManticore', b'maxComp7PrestigePointsVehicle'): 2073, 
   (b'maxComp7ArchiveManticore', b'maxEquipmentDamageDealt'): 2074, 
   (b'maxComp7ArchiveManticore', b'maxEquipmentDamageDealtVehicle'): 2075, 
   (b'maxComp7ArchiveManticore', b'maxHealthRepair'): 2076, 
   (b'maxComp7ArchiveManticore', b'maxHealthRepairVehicle'): 2077, 
   (b'maxComp7ArchiveManticore', b'maxWinSeries'): 2078, 
   (b'maxComp7ArchiveManticore', b'maxSquadWinSeries'): 2079, 
   (b'singleAchievements', b'comp7_5_1'): 2081, 
   (b'singleAchievements', b'comp7_5_2'): 2082, 
   (b'singleAchievements', b'comp7_5_3'): 2083, 
   (b'singleAchievements', b'comp7_5_yearly_iron'): 2084, 
   (b'singleAchievements', b'comp7_5_yearly_bronze'): 2085, 
   (b'singleAchievements', b'comp7_5_yearly_silver'): 2086, 
   (b'singleAchievements', b'comp7_5_yearly_gold'): 2087, 
   (b'singleAchievements', b'comp7_5_yearly_champion'): 2088, 
   (b'singleAchievements', b'comp7_5_yearly_legend'): 2089, 
   (b'singleAchievements', b'ls2_0Medal'): 2090, 
   (b'singleAchievements', b'sccHero'): 2091, 
   (b'steamAchievements', b'steamGetTankLevel11Medal'): 2092, 
   (b'singleAchievements', b'wt2025progression'): 2093, 
   (b'singleAchievements', b'twoPointZeroMedal'): 2094, 
   (b'singleAchievements', b'twoPointZeroCollectorMedal'): 2095, 
   (b'singleAchievements', b'hw2025Medal'): 2096, 
   (b'singleAchievements', b'NY26_AtmsphrLevel'): 2097, 
   (b'singleAchievements', b'NY26_CelebChallenge'): 2098, 
   (b'singleAchievements', b'grinch_medal_2026'): 2099, 
   (b'singleAchievements', b'15YearsOfService'): 2100, 
   (b'singleAchievements', b'LunarNY2026CN'): 2101, 
   (b'singleAchievements', b'BattlePassCommonPr_19'): 2019, 
   (b'singleAchievements', b'BattlePassCommonPr_20'): 2020, 
   (b'singleAchievements', b'BattlePassCommonPr_21'): 2102, 
   (b'singleAchievements', b'BattlePassCommonPr_21extra_1'): 2103, 
   (b'singleAchievements', b'BattlePassCommonPr_21extra_2'): 2104, 
   (b'singleAchievements', b'BPReserveAchievement_4'): 2105, 
   (b'singleAchievements', b'BPReserveAchievement_5'): 2106, 
   (b'singleAchievements', b'BPReserveAchievement_6'): 2107, 
   (b'singleAchievements', b'BPReserveAchievement_7'): 2108, 
   (b'singleAchievements', b'BPReserveAchievement_9'): 2109, 
   (b'singleAchievements', b'wot16thAnniversary'): 2110, 
   (b'singleAchievements', b'wt2026progression'): 2111, 
   (b'achievements', b'readyForBattleFossaAssault'): 2112, 
   (b'achievements', b'readyForBattleFossaSniper'): 2113, 
   (b'achievements', b'readyForBattleFossaSupport'): 2114, 
   (b'comp7ArchiveDragon', b'xp'): 2115, 
   (b'comp7ArchiveDragon', b'battlesCount'): 2116, 
   (b'comp7ArchiveDragon', b'wins'): 2117, 
   (b'comp7ArchiveDragon', b'winAndSurvived'): 2118, 
   (b'comp7ArchiveDragon', b'losses'): 2119, 
   (b'comp7ArchiveDragon', b'survivedBattles'): 2120, 
   (b'comp7ArchiveDragon', b'frags'): 2121, 
   (b'comp7ArchiveDragon', b'shots'): 2122, 
   (b'comp7ArchiveDragon', b'directHits'): 2123, 
   (b'comp7ArchiveDragon', b'spotted'): 2124, 
   (b'comp7ArchiveDragon', b'damageDealt'): 2125, 
   (b'comp7ArchiveDragon', b'damageReceived'): 2126, 
   (b'comp7ArchiveDragon', b'capturePoints'): 2127, 
   (b'comp7ArchiveDragon', b'droppedCapturePoints'): 2128, 
   (b'comp7ArchiveDragon', b'originalXP'): 2129, 
   (b'comp7ArchiveDragon', b'damageAssistedTrack'): 2130, 
   (b'comp7ArchiveDragon', b'damageAssistedRadio'): 2131, 
   (b'comp7ArchiveDragon', b'directHitsReceived'): 2132, 
   (b'comp7ArchiveDragon', b'noDamageDirectHitsReceived'): 2133, 
   (b'comp7ArchiveDragon', b'piercingsReceived'): 2134, 
   (b'comp7ArchiveDragon', b'explosionHitsReceived'): 2135, 
   (b'comp7ArchiveDragon', b'explosionHits'): 2136, 
   (b'comp7ArchiveDragon', b'piercings'): 2137, 
   (b'comp7ArchiveDragon', b'potentialDamageReceived'): 2138, 
   (b'comp7ArchiveDragon', b'damageBlockedByArmor'): 2139, 
   (b'comp7ArchiveDragon', b'battlesOnStunningVehicles'): 2140, 
   (b'comp7ArchiveDragon', b'stunNum'): 2141, 
   (b'comp7ArchiveDragon', b'damageAssistedStun'): 2142, 
   (b'comp7ArchiveDragon', b'winSeries'): 2143, 
   (b'comp7ArchiveDragon', b'squadWinSeries'): 2144, 
   (b'comp7ArchiveDragon', b'comp7PrestigePoints'): 2145, 
   (b'comp7ArchiveDragon', b'roleSkillUsed'): 2146, 
   (b'comp7ArchiveDragon', b'healthRepair'): 2147, 
   (b'comp7ArchiveDragon', b'poiCapturable'): 2148, 
   (b'comp7ArchiveDragon', b'superSquadBattlesCount'): 2149, 
   (b'comp7ArchiveDragon', b'superSquadWins'): 2150, 
   (b'maxComp7ArchiveDragon', b'maxXP'): 2151, 
   (b'maxComp7ArchiveDragon', b'maxXPVehicle'): 2152, 
   (b'maxComp7ArchiveDragon', b'maxFrags'): 2153, 
   (b'maxComp7ArchiveDragon', b'maxFragsVehicle'): 2154, 
   (b'maxComp7ArchiveDragon', b'maxDamage'): 2155, 
   (b'maxComp7ArchiveDragon', b'maxDamageVehicle'): 2156, 
   (b'maxComp7ArchiveDragon', b'maxComp7PrestigePoints'): 2157, 
   (b'maxComp7ArchiveDragon', b'maxComp7PrestigePointsVehicle'): 2158, 
   (b'maxComp7ArchiveDragon', b'maxEquipmentDamageDealt'): 2159, 
   (b'maxComp7ArchiveDragon', b'maxEquipmentDamageDealtVehicle'): 2160, 
   (b'maxComp7ArchiveDragon', b'maxHealthRepair'): 2161, 
   (b'maxComp7ArchiveDragon', b'maxHealthRepairVehicle'): 2162, 
   (b'maxComp7ArchiveDragon', b'maxWinSeries'): 2163, 
   (b'maxComp7ArchiveDragon', b'maxSquadWinSeries'): 2164, 
   (b'singleAchievements', b'comp7_6_1'): 2166, 
   (b'singleAchievements', b'comp7_6_yearly_iron'): 2167, 
   (b'singleAchievements', b'comp7_6_yearly_bronze'): 2168, 
   (b'singleAchievements', b'comp7_6_yearly_silver'): 2169, 
   (b'singleAchievements', b'comp7_6_yearly_gold'): 2170, 
   (b'singleAchievements', b'comp7_6_yearly_champion'): 2171, 
   (b'singleAchievements', b'comp7_6_yearly_legend'): 2172, 
   (b'singleAchievements', b'hw2026Medal_1'): 2173, 
   (b'singleAchievements', b'hw2026Medal_2'): 2174, 
   (b'singleAchievements', b'hw2026Medal_3'): 2175, 
   (b'singleAchievements', b'FortRushMedal_2026'): 2176, 
   (b'singleAchievements', b'HO27_AtmsphrLevel'): 2177, 
   (b'singleAchievements', b'HO27_CelebChallenge'): 2178, 
   (b'singleAchievements', b'16YearsOfService'): 2179, 
   (b'singleAchievements', b'grinch_medal_2027'): 2180, 
   (b'singleAchievements', b'comp7_6_2'): 2181}
DB_ID_TO_RECORD = {value: key for key, value in viewitems(RECORD_DB_IDS)}
RECORD_DB_IDS.update({(b'vehTypeFrags', b''): 863, 
   (b'a15x15Cut', b''): 864, 
   (b'a7x7Cut', b''): 865, 
   (b'rated7x7Cut', b''): 866, 
   (b'historicalCut', b''): 867, 
   (b'fortBattlesCut', b''): 868, 
   (b'fortSortiesCut', b''): 869, 
   (b'globalMapCommonCut', b''): 870, 
   (b'falloutCut', b''): 871, 
   (b'rankedCut', b''): 930, 
   (b'rankedCutSeason1', b''): 1400, 
   (b'rankedCutSeason2', b''): 1401, 
   (b'rankedCutSeason3', b''): 1402, 
   (b'rankedCut_10x10', b''): 1551, 
   (b'a30x30Cut', b''): 1138, 
   (b'playerBadges', b''): 1145, 
   (b'rareAchievements', b''): 872, 
   (b'epicBattleCut', b''): 873, 
   (b'comp7CutSeason1', b''): 1727, 
   (b'comp7CutSeason2', b''): 1784, 
   (b'comp7CutSeason3', b''): 1861, 
   (b'comp7CutArchiveGriffin', b''): 1913, 
   (b'vehicleAchievements', b''): 1936, 
   (b'customizationAchievements', b''): 1937, 
   (b'comp7CutArchivePegasus', b''): 1999, 
   (b'comp7CutArchiveManticore', b''): 2078, 
   (b'comp7CutArchiveDragon', b''): 2165, 
   (b'statTrackersVehStatsCut', b''): 2023})
BATTLE_HERO_MEDAL_SET = {RECORD_DB_IDS[achievementDescriptor] for achievementDescriptor in [
 (
  b'achievements', b'warrior'),
 (
  b'achievements', b'invader'),
 (
  b'achievements', b'sniper'),
 (
  b'achievements', b'sniper2'),
 (
  b'achievements', b'mainGun'),
 (
  b'achievements', b'defender'),
 (
  b'achievements', b'steelwall'),
 (
  b'achievements', b'supporter'),
 (
  b'achievements', b'scout'),
 (
  b'achievements', b'evileye')]}
EPIC_MEDAL_SET = {RECORD_DB_IDS[achievementDescriptor] for achievementDescriptor in [
 (
  b'achievements', b'medalWittmann'),
 (
  b'achievements', b'medalRadleyWalters'),
 (
  b'achievements', b'medalLafayettePool'),
 (
  b'achievements', b'heroesOfRassenay'),
 (
  b'achievements', b'medalBillotte'),
 (
  b'achievements', b'medalBrunoPietro'),
 (
  b'achievements', b'medalTarczay'),
 (
  b'achievements', b'medalBurda'),
 (
  b'achievements', b'medalPascucci'),
 (
  b'achievements', b'medalDumitru'),
 (
  b'achievements', b'medalOskin'),
 (
  b'achievements', b'medalLehvaslaiho'),
 (
  b'achievements', b'medalNikolas'),
 (
  b'achievements', b'medalOrlik'),
 (
  b'achievements', b'medalHalonen'),
 (
  b'achievements', b'medalKolobanov'),
 (
  b'achievements', b'medalFadin'),
 (
  b'achievements', b'medalDeLanglade'),
 (
  b'achievements', b'medalGore'),
 (
  b'achievements', b'huntsman'),
 (
  b'achievements', b'medalTamadaYoshio'),
 (
  b'achievements', b'medalStark')]}
BIT_STORAGES = {}
lmap((lambda rec: BIT_STORAGES.setdefault((rec[0], rec[3]), []).append(rec[1])), (rec for rec in RECORDS if rec[2] == b'b'))
RECORD_MAX_VALUES = {rec[:2]: rec[4] for rec in RECORDS if rec[2] == b'p'}
PLATFORM_ACHIEVEMENTS = {b'steamLittleSavingsMedal': (
                              (
                               b'steamAchievements', b'steamLittleSavingsMedal'), (b'steamAchievements', b'steamBattleCredits')), 
   b'steamMintedCoinMedal': (
                           (
                            b'steamAchievements', b'steamMintedCoinMedal'), (b'steamAchievements', b'steamBattleCredits')), 
   b'steamKingMidasMedal': (
                          (
                           b'steamAchievements', b'steamKingMidasMedal'), (b'steamAchievements', b'steamBattleCredits')), 
   b'steamGoodStudentMedal': (
                            (
                             b'steamAchievements', b'steamGoodStudentMedal'), (b'steamAchievements', b'steamBattleXP')), 
   b'steamBattleHardenedMedal': (
                               (
                                b'steamAchievements', b'steamBattleHardenedMedal'), (b'steamAchievements', b'steamBattleXP')), 
   b'steamExperienceMedal': (
                           (
                            b'steamAchievements', b'steamExperienceMedal'), (b'steamAchievements', b'steamBattleXP')), 
   b'steamHandyMedal': (
                      (
                       b'steamAchievements', b'steamHandyMedal'), (b'steamAchievements', b'steamFreeXP')), 
   b'steamUniversalResourceMedal': (
                                  (
                                   b'steamAchievements', b'steamUniversalResourceMedal'), (b'steamAchievements', b'steamFreeXP')), 
   b'steamPowerKnowledgeMedal': (
                               (
                                b'steamAchievements', b'steamPowerKnowledgeMedal'), (b'steamAchievements', b'steamFreeXP')), 
   b'steamSuchWorkMedal': (
                         (
                          b'steamAchievements', b'steamSuchWorkMedal'), (b'steamAchievements', b'steamFrags')), 
   b'steamNothingPersonalMedal': (
                                (
                                 b'steamAchievements', b'steamNothingPersonalMedal'), (b'steamAchievements', b'steamFrags')), 
   b'steamTheBeginningMedal': (
                             (
                              b'steamAchievements', b'steamTheBeginningMedal'), (b'steamAchievements', b'steamFrags')), 
   b'steamGetMaxMedal': (
                       (
                        b'steamAchievements', b'steamGetMaxMedal'), None), 
   b'steamThreeCheersMedal': (
                            (
                             b'steamAchievements', b'steamThreeCheersMedal'), (b'steamAchievements', b'steamMasteryMarks')), 
   b'steamGoldenFiveMedal': (
                           (
                            b'steamAchievements', b'steamGoldenFiveMedal'), (b'steamAchievements', b'steamMasteryMarks')), 
   b'steamNotPerfectMedal': (
                           (
                            b'steamAchievements', b'steamNotPerfectMedal'), None), 
   b'steamForWarriorMedal': (
                           (
                            b'steamAchievements', b'steamForWarriorMedal'), None), 
   b'steamForSteelWallMedal': (
                             (
                              b'steamAchievements', b'steamForSteelWallMedal'), None), 
   b'steamForBonecrusherMedal': (
                               (
                                b'steamAchievements', b'steamForBonecrusherMedal'), None), 
   b'steamOrderMedal': (
                      (
                       b'steamAchievements', b'steamOrderMedal'), (b'steamAchievements', b'steamBattleHeroes')), 
   b'steamSpottedMedal': (
                        (
                         b'steamAchievements', b'steamSpottedMedal'), (b'steamAchievements', b'steamSpotted')), 
   b'steamFighterMedal': (
                        (
                         b'steamAchievements', b'steamFighterMedal'), None), 
   b'steamBasePointsMedal': (
                           (
                            b'steamAchievements', b'steamBasePointsMedal'), (b'steamAchievements', b'steamBasePoints')), 
   b'steamHardCharacterMedal': (
                              (
                               b'steamAchievements', b'steamHardCharacterMedal'), (b'steamAchievements', b'steamHardCharacter')), 
   b'steamMediumMedal': (
                       (
                        b'steamAchievements', b'steamMediumMedal'), (b'steamAchievements', b'steamMedium')), 
   b'steamATSPGMedal': (
                      (
                       b'steamAchievements', b'steamATSPGMedal'), (b'steamAchievements', b'steamATSPG')), 
   b'steamDieHardMedal': (
                        (
                         b'steamAchievements', b'steamDieHardMedal'), None), 
   b'steamDestroyerMedal': (
                          (
                           b'steamAchievements', b'steamDestroyerMedal'), None), 
   b'steamMediumPerformanceMedal': (
                                  (
                                   b'steamAchievements', b'steamMediumPerformanceMedal'), None), 
   b'steamReconnoiterMedal': (
                            (
                             b'steamAchievements', b'steamReconnoiterMedal'), (b'steamAchievements', b'steamReconnoiter')), 
   b'steamPotentialStunMedal': (
                              (
                               b'steamAchievements', b'steamPotentialStunMedal'), (b'steamAchievements', b'steamPotentialStun')), 
   b'steamMileageMedal': (
                        (
                         b'steamAchievements', b'steamMileageMedal'), (b'steamAchievements', b'steamMileage')), 
   b'steamHorizonSupportMedal': (
                               (
                                b'steamAchievements', b'steamHorizonSupportMedal'), None), 
   b'steamSmallSupportMedal': (
                             (
                              b'steamAchievements', b'steamSmallSupportMedal'), None), 
   b'steamBootcampMedal': (
                         (
                          b'steamAchievements', b'steamBootcampMedal'), None), 
   b'steamBriefingMedal': (
                         (
                          b'steamAchievements', b'steamBriefingMedal'), None), 
   b'steamGetTankLevel5Medal': (
                              (
                               b'steamAchievements', b'steamGetTankLevel5Medal'), None), 
   b'steamGetTankLevel6Medal': (
                              (
                               b'steamAchievements', b'steamGetTankLevel6Medal'), None), 
   b'steamGetTankLevel7Medal': (
                              (
                               b'steamAchievements', b'steamGetTankLevel7Medal'), None), 
   b'steamGetTankLevel8Medal': (
                              (
                               b'steamAchievements', b'steamGetTankLevel8Medal'), None), 
   b'steamGetTankLevel9Medal': (
                              (
                               b'steamAchievements', b'steamGetTankLevel9Medal'), None), 
   b'steamGetTankLevel10Medal': (
                               (
                                b'steamAchievements', b'steamGetTankLevel10Medal'), None), 
   b'steamGetTankLevel11Medal': (
                               (
                                b'steamAchievements', b'steamGetTankLevel11Medal'), None), 
   b'steamDoPotapovQuestMedal': (
                               (
                                b'steamAchievements', b'steamDoPotapovQuestMedal'), None), 
   b'steamDoAllBranchPotapovQuestMedal': (
                                        (
                                         b'steamAchievements', b'steamDoAllBranchPotapovQuestMedal'), None), 
   b'steamDoOperationMedal': (
                            (
                             b'steamAchievements', b'steamDoOperationMedal'), None), 
   b'steamEquipTypeMedal': (
                          (
                           b'steamAchievements', b'steamEquipTypeMedal'), None), 
   b'steamShellTypeMedal': (
                          (
                           b'steamAchievements', b'steamShellTypeMedal'), None), 
   b'steamBreakThroughMedal': (
                             (
                              b'steamAchievements', b'steamBreakThroughMedal'), (b'steamAchievements', b'steamBreakThrough')), 
   b'steamStopMedal': (
                     (
                      b'steamAchievements', b'steamStopMedal'), (b'steamAchievements', b'steamStop')), 
   b'steamRandomFightMedal': (
                            (
                             b'steamAchievements', b'steamRandomFightMedal'), None), 
   b'steamMainGunMedal': (
                        (
                         b'steamAchievements', b'steamMainGunMedal'), None), 
   b'steamShootToKillMedal': (
                            (
                             b'steamAchievements', b'steamShootToKillMedal'), None), 
   b'steamBruteForceMedal': (
                           (
                            b'steamAchievements', b'steamBruteForceMedal'), None), 
   b'steamGuerrillaMedal': (
                          (
                           b'steamAchievements', b'steamGuerrillaMedal'), None), 
   b'steamImpenetrableMedal': (
                             (
                              b'steamAchievements', b'steamImpenetrableMedal'), None), 
   b'steamTurnOffMedal': (
                        (
                         b'steamAchievements', b'steamTurnOffMedal'), None), 
   b'steamRadioMedal': (
                      (
                       b'steamAchievements', b'steamRadioMedal'), None), 
   b'steamLastHeroMedal': (
                         (
                          b'steamAchievements', b'steamLastHeroMedal'), None), 
   b'steamTopLeagueMedal': (
                          (
                           b'steamAchievements', b'steamTopLeagueMedal'), (b'steamAchievements', b'steamTopLeague'))}

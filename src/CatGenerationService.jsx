import { chooseRandomAssetEntry } from './AssetPathUtils'

function generateCat() {
  const pattern = chooseRandomAssetEntry('./assets/agouti', 'directory').name
  const band = chooseRandomAssetEntry(`./assets/agouti/${pattern}`, 'file').name
    .replace(/\.[^.]+$/, '')
	const bellyType = chooseRandomAssetEntry(`./assets/countershading/belly`, 'file').name
		.replace(/\.[^.]+$/, '')
	const backType = chooseRandomAssetEntry(`./assets/countershading/back`, 'file').name
		.replace(/\.[^.]+$/, '')
	const faceType = chooseRandomAssetEntry(`./assets/countershading/face`, 'file').name
		.replace(/\.[^.]+$/, '')
  const whiteLevel = Math.floor(Math.random() * 2) == 1 ? chooseRandomAssetEntry('./assets/white', 'directory').name  : 'none'
  const highWhiteShapes = whiteLevel === 'high' ? chooseWhiteShapes('high') : []
  const mediumWhiteShapes = whiteLevel === 'medium' ? chooseWhiteShapes('medium') : []
  const lowWhiteShapes = whiteLevel === 'low' || whiteLevel === 'medium'
    ? chooseWhiteShapes('low')
    : []
  const hasColorpoint = 100 * Math.random() < 7
  const hasDilute = 100 * Math.random() < 17
  const hasRed = 100 * Math.random() < 30
  const redType = hasRed ? (100*Math.random() < 40 ? 'tortie' : 'full') : 'none'
  const tortiePattern = chooseRandomAssetEntry(`./assets/red/tortie/${whiteLevel}/redScreen`, 'file').name
  const hasSilver = 100 * Math.random() < 3
  const hasAgouti = 100 * Math.random() < 75
  const hasBlueEyes = chooseHasBlueEyes(whiteLevel, hasColorpoint)
  const skinBase = chooseSkinBase(whiteLevel, hasAgouti, hasDilute, redType)

  const newCat = {
    "coat": {
      "base": "black",
      "tintRed": normalDistribution(15, 15),
      "tintYellow": normalDistribution(10, 15),
      "tintPale": normalDistribution(5, 20)
    },
    "agouti": {
      "has": hasAgouti,
      "hueShift": normalDistribution(0, 40),
      "pattern": pattern,
      "band": band,
      "countershading": {
        "belly": {
          "type": bellyType,
          "tint": normalDistribution(85, 25),
					"tintPale": normalDistribution(50, 40)
        },
        "back": {
          "type": backType,
          "tint": normalDistribution(85, 20)
        },
        "face": {
          "type": faceType
        }
      }
    },
    "silver": {
      "has": hasSilver,
      "tintMonochrome": normalDistribution(90, 20),
      "tintWhite": normalDistribution(25, 20),
      "pattern": chooseRandomAssetEntry('./assets/silver/pattern', 'file').name
        .replace(/\.[^.]+$/, ''),
      "smokePattern": chooseRandomAssetEntry('./assets/silver/smokePattern', 'file').name
        .replace(/\.[^.]+$/, ''),
      "patternOpacity": normalDistribution(20, 50)
    },
    "colorpoint": {
      "has": hasColorpoint,
      "tintMonochrome": normalDistribution(90, 20),
      "tintLighten": normalDistribution(25, 10),
      "innerBloomSaturation": normalDistribution(70, 25),
      "outerBloomSaturation": normalDistribution(60, 25),
      "overlaySaturation": normalDistribution(60, 35),
      "colorburnSaturation": normalDistribution(15, 25),
      "innerBloomPattern": chooseRandomAssetEntry('./assets/colorpoint/innerBloom', 'file').name
        .replace(/\.[^.]+$/, ''),
      "outerBloomPattern": chooseRandomAssetEntry('./assets/colorpoint/outerBloom', 'file').name
        .replace(/\.[^.]+$/, ''),
      "overlayPattern": chooseRandomAssetEntry('./assets/colorpoint/overlay', 'file').name
        .replace(/\.[^.]+$/, ''),
      "colorburnPattern": chooseRandomAssetEntry('./assets/colorpoint/colorburn', 'file').name
        .replace(/\.[^.]+$/, '')
    },
    "dilute": {
      "has": hasDilute,
      "tintMonochrome": normalDistribution(90, 10),
      "tintBlue": normalDistribution(45, 15),
      "tintPale": normalDistribution(45, 35),
      "bellyType": chooseRandomAssetEntry(`./assets/dilute/belly`, 'file').name
        .replace(/\.[^.]+$/, ''),
      "bellySaturation": normalDistribution(50, 50),
      "bellyRufousing": normalDistribution(50, 50)
    },
    "red": {
      "has": hasRed,
      "type": redType,
      "tortiePattern": tortiePattern,
      "tintRed": normalDistribution(30, 15),
      "tintMuted": normalDistribution(40, 20)
    },
    "white": {
      "level": whiteLevel,
      "shapes": {
        "high": highWhiteShapes,
        "medium": mediumWhiteShapes,
        "low": lowWhiteShapes
      }
    },
    "skin": {
      "base": skinBase,
      "tintGrey": normalDistribution(25, 30),
      "tintPink": normalDistribution(50, 20)
    },
    "eyes": {
      "blue": hasBlueEyes,
      "blueSaturation": normalDistribution(85, 25),
      "blueTintPale": normalDistribution(0, 20),
      "tintCopper": normalDistribution(7, 75),
      "tintGreen": normalDistribution(7, 75),
      "shadowDepth": normalDistribution(50, 40),
      "glowDepth": normalDistribution(80, 20),
      "reflection": chooseRandomAssetEntry(`./assets/eyeshine/reflection`, 'file').name
        .replace(/\.[^.]+$/, ''),
      "pupilTintBlue": normalDistribution(25, 75),
      "pupilTintRed": normalDistribution(5, 75),
      "pupilGlintTintPurple": normalDistribution(5, 60),
      "pupilGlintTintYellow": normalDistribution(30, 60)
    },
    "whiskers": chooseRandomAssetEntry('./assets/whiskers', 'file').name
      .replace(/\.[^.]+$/, ''),
    "summary": {
      "descriptor": "fluffy"
    },
    "highlightColor": normalDistribution(0, 255)
  }

  return newCat
}

function normalDistribution(mean, stdev) {
  return Math.abs(mean + stdev * (Math.random() + Math.random() + Math.random() - 1.5));
}

function chooseWhiteShapes(level) {
  const whiteShapes = []
  let n
  switch(level) {
    case 'low': 
      n = Math.ceil(normalDistribution(0, 1.5)) + 1
      break
    case 'medium': 
      n = 1
      break
    case 'high': 
      n = 1
      break
  }
  for (let i = 0; i < n; i++) {
    whiteShapes.push(chooseRandomAssetEntry(`./assets/white/${level}`, 'file').name)
  }
  return whiteShapes
}

function chooseHasBlueEyes(level, colorpoint) {
  const seed = 100 * Math.random()
  if (colorpoint ||
    (level === 'low' && seed < 4) ||
    (level === 'medium' && seed < 30) ||
    (level === 'high' && seed < 60)) {
      return true
    }
  return false
}

function chooseSkinBase(whiteLevel, hasAgouti, hasDilute, redType) {
  if (whiteLevel === 'high' || whiteLevel === 'medium' || redType === 'full') return 'baseWhite'
  if (!hasAgouti) {
    if (!hasDilute) {
      return 'baseBlack'
    }
    return 'baseGrey'
  }
  return 'base'
}

export default generateCat;

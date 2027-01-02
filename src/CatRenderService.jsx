import React from 'react'
import { getAssetUrl } from './AssetPathUtils'

class CatLayers extends React.Component {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <div>
        <img src={getAssetUrl('./assets/BACKSPLASH.png')} style={{position: 'absolute', inset: 0, width: '100%', filter: `hue-rotate(${this.props.myCat.highlightColor}deg)`, opacity: .5}} />
        <CatCoat coat = {this.props.myCat.coat} />
				<CatSilver1 silver = {this.props.myCat.silver} />
				<CatAgouti myCat = {this.props.myCat} />
				<CatDilute myCat = {this.props.myCat} />
				<CatSilver2 myCat = {this.props.myCat} />
				<CatColorpoint myCat = {this.props.myCat} />
				<CatRed myCat = {this.props.myCat} />
				{!this.props.myCat.agouti.has && !this.props.myCat.red.has && <img src={getAssetUrl('./assets/solid/blush.png')} style={{position: 'absolute', inset: 0, width: '100%'}} />}
				<CatWhite white = {this.props.myCat.white} />

				<CatSkin skin = {this.props.myCat.skin} />
				<CatEyes myCat = {this.props.myCat} />

				<img src={getAssetUrl('./assets/LINES.png')} style={{position: 'absolute', inset: 0, width: '100%'}} />
				<CatReflection reflection = {this.props.myCat.eyes.reflection} />
				<img src={getAssetUrl('./assets/HIGHLIGHTS.png')} style={{position: 'absolute', inset: 0, width: '100%', filter: `hue-rotate(${this.props.myCat.highlightColor}deg)`, opacity: .7}} />
				<CatWhiskers whiskers = {this.props.myCat.whiskers} />
      </div>
    )
  }
}

class CatCoat extends React.Component {
  render() {
    return (
			<div>
      	<img src={getAssetUrl(`./assets/coat/${this.props.coat.base}/base.png`)}
					style={{position: 'absolute', inset: 0, width: '100%'}} />
			  <img src={getAssetUrl(`./assets/coat/${this.props.coat.base}/tintYellow.png`)}
					style={{position: 'absolute', inset: 0, width: '100%', opacity: this.props.coat.tintYellow/100}} />
				<img src={getAssetUrl(`./assets/coat/${this.props.coat.base}/tintRed.png`)}
					style={{position: 'absolute', inset: 0, width: '100%', opacity: this.props.coat.tintRed/100}} />
				<img src={getAssetUrl(`./assets/coat/${this.props.coat.base}/tintPale.png`)}
					style={{position: 'absolute', inset: 0, width: '100%', opacity: this.props.coat.tintPale/100}} />
			</div>
    )
  }
}

class CatSilver1 extends React.Component {
  render() {
		if (!this.props.silver.has) return null
    return (
			<div>
				<img src={getAssetUrl('./assets/silver/base.png')}
					style={{position: 'absolute', inset: 0, width: '100%', opacity: this.props.silver.tintWhite/100}} />
				<img src={getAssetUrl(`./assets/silver/pattern/${this.props.silver.pattern}.png`)}
					style={{position: 'absolute', inset: 0, width: '100%', opacity: this.props.silver.patternOpacity/100}} />
			</div>
		)
  }
}

class CatAgouti extends React.Component {
  render() {
		const agouti = this.props.myCat.agouti
		return (
			<div>
				{/* render countershading */}
				<img src={getAssetUrl(`./assets/countershading/back/${agouti.countershading.back.type}.png`)}
					style = {{
						position: 'absolute', 
						inset: 0, 
						width: '100%', 
						mixBlendMode: 'overlay',
						opacity: agouti.countershading.back.tint/200
						}} />

				<img src={getAssetUrl(`./assets/countershading/belly/${agouti.countershading.belly.type}.png`)}
					style = {{
						position: 'absolute', 
						inset: 0, 
						width: '100%', 
						mixBlendMode: 'overlay',
						opacity: agouti.countershading.belly.tint/200
						}} />

				<img src={getAssetUrl(`./assets/countershading/belly/${agouti.countershading.belly.type}.png`)}
					style = {{
						position: 'absolute', 
						inset: 0, 
						width: '100%', 
						mixBlendMode: 'screen',
						opacity: agouti.countershading.belly.tintPale/100
						}} />

			<img src={getAssetUrl(`./assets/countershading/face/${agouti.countershading.face.type}.png`)}
					style={{position: 'absolute', inset: 0, width: '100%'}} />

				{/* render stripes */}
				<img src={getAssetUrl(`./assets/agouti/${agouti.pattern}/${agouti.band}.png`)}
					style={{position: 'absolute', inset: 0, width: '100%', filter: `hue-rotate(${agouti.hueShift}deg`}} />
				{ /*	solid on top */
					!agouti.has && !this.props.myCat.silver.has && !this.props.myCat.red.has && (
						<img src={getAssetUrl('./assets/solid/black/base.png')}
							style={{position: 'absolute', inset: 0, width: '100%', filter: `hue-rotate(-${agouti.hueShift}deg`}} />
					)
				}
				{/* tortoiseshell */
					!agouti.has && this.props.myCat.red.type === 'tortie' && !this.props.myCat.silver.has && (
						<img src={getAssetUrl(`./assets/solid/black/tortie/${this.props.myCat.white.level}/${this.props.myCat.red.tortiePattern}`)}
							style={{position: 'absolute', inset: 0, width: '100%'}} />
					)
				}
				{/* smoke tortie */
					!agouti.has && this.props.myCat.red.type === 'tortie' && this.props.myCat.silver.has && (
						<img src={getAssetUrl(`./assets/silver/smokePattern/tortie/low/${this.props.myCat.red.tortiePattern}`)}
							style={{position: 'absolute', inset: 0, width: '100%'}} />
					)
				}
				{
					!agouti.has && this.props.myCat.silver.has && !this.props.myCat.red.has && (
						<img src={getAssetUrl(`./assets/silver/smokePattern/${this.props.myCat.silver.smokePattern}.png`)}
							style={{position: 'absolute', inset: 0, width: '100%', filter: `hue-rotate(-${agouti.hueShift}deg`}} />
					)
				}
			</div>
		)
  }
}

class CatSilver2 extends React.Component {
  render() {
		const silver = this.props.myCat.silver
		if (!silver.has) return null
    return (
			<div>
				<img src={getAssetUrl('./assets/silver/monochrome.png')}
					style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode:'color', opacity: silver.tintMonochrome/100}} />
			</div>
		)
  }
}

class CatColorpoint extends React.Component {
  render() {
		const colorpoint = this.props.myCat.colorpoint
		console.log(colorpoint)
		if (!colorpoint.has) return null
    return (
			<div>
				{!this.props.myCat.agouti.has &&
					<img src={getAssetUrl('./assets/colorpoint/saturationSolid.png')} style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode:'saturation', opacity: .9}} />
				}
				<img src={getAssetUrl('./assets/colorpoint/monochrome.png')}
					style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode:'color', opacity: colorpoint.tintMonochrome/100 - !this.props.myCat.agouti.has*.5}} />
				<img src={getAssetUrl('./assets/colorpoint/lighten.png')}
					style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode:'screen', opacity: colorpoint.tintLighten/100 - this.props.myCat.dilute.has*.5}} />
				<img src={getAssetUrl(`./assets/colorpoint/outerBloom/${colorpoint.outerBloomPattern}.png`)}
					style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode: 'screen', opacity: colorpoint.outerBloomSaturation/100}} />
				<img src={getAssetUrl(`./assets/colorpoint/innerBloom/${colorpoint.innerBloomPattern}.png`)}
					style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode:'normal', opacity: colorpoint.innerBloomSaturation/100}} />
				<img src={getAssetUrl(`./assets/colorpoint/overlay/${colorpoint.overlayPattern}.png`)}
					style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode:'overlay', opacity: colorpoint.overlaySaturation/100}} />
				<img src={getAssetUrl(`./assets/colorpoint/colorburn/${colorpoint.colorburnPattern}.png`)}
					style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode:'color-burn', opacity: colorpoint.colorburnSaturation/100}} />
			</div>
		)
  }
}

class CatDilute extends React.Component {
  render() {
		console.log(this.props)
		const dilute = this.props.myCat.dilute
    if (!dilute.has) return null
    return (
      <div>
        <img src={getAssetUrl('./assets/dilute/monochrome.png')} style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode:'color', opacity: dilute.tintMonochrome/100}} />
				<img src={getAssetUrl('./assets/dilute/tintBlue.png')} style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode:'overlay', opacity: dilute.tintBlue/100 * !this.props.myCat.agouti.has*2}} />
				<img src={getAssetUrl('./assets/dilute/tintPale.png')} style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode:'screen', opacity: (dilute.tintPale/100 + !this.props.myCat.agouti.has*.25)}} />
				{this.props.myCat.agouti.has &&
					<>
						<img src={getAssetUrl(`./assets/dilute/belly/${dilute.bellyType}.png`)} style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode:'overlay', opacity: dilute.bellyRufousing/200}} />
						<img src={getAssetUrl(`./assets/dilute/belly/${dilute.bellyType}.png`)} style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode:'screen', opacity: dilute.bellySaturation/200}} />
					</>
				}
      </div>
    )
  }
}

class CatRed extends React.Component {
  render() {
    const red = this.props.myCat.red
    if (!red.has) return null
		const path = (red.type === 'tortie') ? `./assets/red/tortie/${this.props.myCat.white.level}` : './assets/red/full'
		const fileDest = (red.type === 'tortie') ? `/${red.tortiePattern}` : '.png'
		console.log(red)
    return (
      <div>
				<img src={getAssetUrl(`${path}/redScreen${fileDest}`)} style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode:'screen', opacity: .85}} />
        <img src={getAssetUrl(`${path}/tintRed${fileDest}`)} style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode:'overlay', opacity: red.tintRed/100}} />
      	<img src={getAssetUrl(`${path}/tintMuted${fileDest}`)} style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode:'color', opacity: red.tintMuted/100}} />
				{(this.props.myCat.colorpoint.has || this.props.myCat.dilute.has) &&
				<img src={getAssetUrl(`${path}/overlayColorRestriction${fileDest}`)} style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode:'overlay', opacity: .3}} />
				}
			</div>
    )
  }
}

class CatWhite extends React.Component {
  render() {
		const { shapes } = this.props.white

    return (
			<div>
				{Object.entries(shapes).flatMap(([level, levelShapes]) =>
					levelShapes.map((shape, index) => (
						<img
							key={`${level}-${shape}-${index}`}
							src={getAssetUrl(`./assets/white/${level}/${shape}`)}
							style={{position: 'absolute', inset: 0, width: '100%'}}
						/>
					))
				)}
			</div>
		)
  }
}

class CatSkin extends React.Component {
  render() {
    return (
			<div>
				<img src={getAssetUrl(`./assets/skin/${this.props.skin.base}.png`)} style={{position: 'absolute', inset: 0, width: '100%'}} />
				<img src={getAssetUrl('./assets/skin/tintGrey.png')} style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode:'color', opacity: this.props.skin.tintGrey/100}} />
				{this.props.skin.base === 'base' && <img src={getAssetUrl('./assets/skin/tintPink.png')} style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode:'overlay', opacity: this.props.skin.tintPink/100}} /> }
			</div>
		)
	}
}

class CatEyes extends React.Component {
  render() {
		const { eyes, red } = this.props.myCat
		return (
		<div>
			<img src={getAssetUrl('./assets/eyes/base.png')}
				style={{position: 'absolute', inset: 0, width: '100%'}} />
			<img src={getAssetUrl('./assets/eyes/tintGreen.png')}
					style={{position: 'absolute', inset: 0, width: '100%', opacity: eyes.tintGreen/100 + red.has*.5}} />
			<img src={getAssetUrl('./assets/eyes/tintCopper.png')}
				style={{position: 'absolute', inset: 0, width: '100%', opacity: eyes.tintCopper/100}} />
				<img src={getAssetUrl('./assets/eyes/tintPale.png')}
					style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode: 'color', opacity: eyes.blueTintPale/50 + red.has*.3}} />


			<img src={getAssetUrl('./assets/eyeshine/shadow.png')}
				style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode:'difference', opacity: eyes.shadowDepth/100}} />
			<img src={getAssetUrl('./assets/eyeshine/glow.png')}
				style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode:'overlay', opacity: eyes.glowDepth/100}} />
			{eyes.blue && (
				<>
				<img src={getAssetUrl('./assets/eyes/blueHue.png')}
					style={{position: 'absolute', inset: 0, width: '100%', mixBlendMode:'color',	opacity: eyes.blueSaturation/100}} />
				<img src={getAssetUrl('./assets/eyes/tintPale.png')}
					style={{position: 'absolute', inset: 0, width: '100%', opacity: eyes.blueTintPale/100}} />
				</>
			)}
			
			<img src={getAssetUrl('./assets/eyeshine/pupil/base.png')}
				style={{position: 'absolute', inset: 0, width: '100%'}} />
			<img src={getAssetUrl('./assets/eyeshine/pupil/tintBlue.png')}
				style={{position: 'absolute', inset: 0, width: '100%', opacity: eyes.pupilTintBlue/100}} />
			<img src={getAssetUrl('./assets/eyeshine/pupil/tintRed.png')}
				style={{position: 'absolute', inset: 0, width: '100%', opacity: eyes.pupilTintRed/100}} />
			<img src={getAssetUrl('./assets/eyeshine/pupil/glintTintPurple.png')}
				style={{position: 'absolute', inset: 0, width: '100%', opacity: eyes.pupilGlintTintPurple/100}} />
			<img src={getAssetUrl('./assets/eyeshine/pupil/glintTintYellow.png')}
				style={{position: 'absolute', inset: 0, width: '100%', opacity: eyes.pupilGlintTintYellow/100}} />
		</div>
    )
  }
}

class CatReflection extends React.Component {
  render() {
    return <img src={getAssetUrl(`./assets/eyeshine/reflection/${this.props.reflection}.png`)} style={{position: 'absolute', inset: 0, width: '100%'}} />
  }
}

class CatWhiskers extends React.Component {
  render() {
    return <img src={getAssetUrl(`./assets/whiskers/${this.props.whiskers}.png`)} style={{position: 'absolute', inset: 0, width: '100%'}} />
  }
}

export default CatLayers;
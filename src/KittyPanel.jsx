import generateCat from './CatGenerationService'
import CatLayers from './CatRenderService'
import { getAssetUrl } from './AssetPathUtils'
import React from 'react'

class KittyPanel extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      myCat: generateCat()
    }
    this.handleReset = this.handleReset.bind(this)
  }

  handleReset() {
    this.setState({ myCat: generateCat() })
  }

  render() {
    return (
      <div>
        <img src={getAssetUrl('./assets/HIGHLIGHTS.png')} style={{ width: '100%', display: 'block' }} />
        <CatImage myCat = {this.state.myCat} />
        <button type="button" onClick={this.handleReset}>
          Generate new cat
        </button>
      </div>)
    }
}

class CatImage extends React.Component {
  render() {
    return (
      <div>
        <CatLayers myCat = {this.props.myCat} />
      </div>
    )
  }
}

export default KittyPanel;
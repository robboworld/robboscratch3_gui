import classNames from 'classnames';
import React, { Component } from 'react';
import { connect } from 'react-redux';
import sharedStyles from './DevicePaletteShared.css';
import formStyles from './RobboPaletteForm.css';
import rowStyles from './DevicePaletteRows.css';
import LaboratoryBoard from './LaboratoryBoard';
import styles from './LaboratoryBoard.css';
import {readLaboratory} from './laboratory-panel-source';
import SensorComponent from './SensorComponent';
import DevicePaletteStatus, {DevicePaletteStatusDot} from './DevicePaletteStatus';
import {ActionTriggerDraggableWindow} from './actions/sensor_actions';
import {ActionSetLCALocal}  from './actions/sensor_actions';

import {defineMessages, injectIntl} from 'react-intl';
import {closeMessage} from './sensor-type-messages';



const messages = defineMessages({
  history: {id: 'gui.RobboGui.LaboratoryPalette.history', defaultMessage: 'Last 10 s'},

    button: {
        id: 'gui.RobboGui.LaboratoryPalette.button',
        description: ' ',
        defaultMessage: 'Button '
    },

    light: {
        id: 'gui.RobboGui.LaboratoryPalette.light',
        description: ' ',
        defaultMessage: 'Light'
    },

    sound: {
        id: 'gui.RobboGui.LaboratoryPalette.sound',
        description: ' ',
        defaultMessage: 'Sound'
    },

    slider: {
        id: 'gui.RobboGui.LaboratoryPalette.slider',
        description: ' ',
        defaultMessage: 'Slider'
    },
    analog: {
        id: 'gui.RobboGui.LaboratoryPalette.analog',
        description: ' ',
        defaultMessage: 'Analog '
    },
    digital: {
        id: 'gui.RobboGui.LaboratoryPalette.digital',
        description: ' ',
        defaultMessage: 'Digital'
    },
    laboratory: {
        id: 'gui.RobboGui.LaboratoryPalette.laboratory',
        description: ' ',
        defaultMessage: 'Laboratory'
    },
    true: {
        id: 'gui.RobboGui.true',
        description: ' ',
        defaultMessage: 'true'
    },
    false: {
        id: 'gui.RobboGui.false',
        description: ' ',
        defaultMessage: 'false'
    }

  });



class LaboratoryPalleteComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {sample: null, history: []};
    this.tick = this.tick.bind(this);
  }

  componentDidMount() {
    this.props.setLCALocal(this.props.LCA);
    this.syncPolling();
  }

  componentDidUpdate(previous) {
    if (previous.visible !== this.props.visible || previous.source !== this.props.source ||
        previous.LCA !== this.props.LCA) this.syncPolling();
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  syncPolling() {
    clearInterval(this.interval);
    if (!this.props.visible) {
      this.setState({sample: null, history: []});
      return;
    }
    this.tick();
    this.interval = setInterval(this.tick, 100);
  }

  tick() {
    const {source = readLaboratory, LCA, lab_external_sensors, external} = this.props;
    const sample = source(LCA, external ? lab_external_sensors : []);
    if (!sample && !this.state.sample) return;
    const time = Date.now();
    const history = sample && this.state.sample && sample.device === this.state.sample.device ?
      this.state.history.filter(entry => time - entry.time < 10000) : [];
    if (sample) history.push({time, data: sample});
    this.setState({sample, history});
  }

  render() {
    const {sample, history} = this.state;
    const labels = {};
    Object.keys(messages).forEach(key => {
      labels[key] = this.props.intl.formatMessage(messages[key]);
    });
    return (



      <div id="lab-1" className={classNames(sharedStyles.palette, sharedStyles.device_palette)}>


            <div id="lab-tittle" className={sharedStyles.header}>
                <span className={sharedStyles.headerTitle}>
                    <DevicePaletteStatusDot
                        api={this.props.LCA}
                        connectedKey="ConnectedLaboratories"
                    />
                    {this.props.intl.formatMessage(messages.laboratory)}
                </span>
                <button
                    type="button"
                    className={sharedStyles.closeButton}
                    aria-label={this.props.intl.formatMessage(closeMessage)}
                    title={this.props.intl.formatMessage(closeMessage)}
                    onClick={this.props.onLaboratoryPaletteWindowClose}
                />
            </div>
            <div className={classNames(sharedStyles.body, formStyles.palette_body)}>
            <DevicePaletteStatus
                api={this.props.LCA}
                connectedKey="ConnectedLaboratories"
            />
            <LaboratoryBoard sample={sample} history={history} labels={labels}/>
            {this.props.external && (
              <div className={classNames(rowStyles.palette_device_list, styles.ports)}>
                {this.props.lab_external_sensors.map((sensor, index) => {
                  const value = sample && sample.external[index];
                  const port = index === 2 ? 'D13' : 'A' + index;
                  return (
                    <SensorComponent
                      key={port}
                      index={index}
                      sensorId={sensor.sensor_id}
                      isSensorVersionNew={sensor.is_sensor_version_new}
                      sensorPictureUrl={`./static/robbo_assets/16/lab_sensor_${sensor.sensor_name}.png`}
                      deviceName={sensor.sensor_device_name}
                      sensorType={sensor.sensor_type}
                      sensorFieldText={port}
                      sensorName={sensor.sensor_name}
                      sensorData={typeof value === 'boolean' ? labels[String(value)] : value}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>
    );
  }
}

const mapStateToProps = state => ({
  lab_external_sensors: state.scratchGui.lab_external_sensors,
  external: state.scratchGui.settings.is_lab_ext_enabled,
  visible: state.scratchGui.draggable_window[2].isShowing
});

export default injectIntl(connect(mapStateToProps, {
  onLaboratoryPaletteWindowClose: () => ActionTriggerDraggableWindow(2),
  setLCALocal: ActionSetLCALocal
})(LaboratoryPalleteComponent));

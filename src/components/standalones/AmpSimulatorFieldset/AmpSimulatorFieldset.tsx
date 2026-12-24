import type React from 'react';
import type { AmpSimulatorParams, PreampType, CabinetType, FenderSpeakerInches } from 'xsound';

import { useCallback, useState } from 'react';
import { useDispatch } from 'react-redux';
import { X } from 'xsound';

import { setMasterVolume } from '/src/slices';
import { Fieldset } from '/src/components/atoms/Fieldset';
import { Legend } from '/src/components/atoms/Legend';
import { Switch } from '/src/components/atoms/Switch';
import { Select } from '/src/components/atoms/Select';
import { ParameterController } from '/src/components/helpers/ParameterController';

export const AmpSimulatorFieldset: React.FC = () => {
  const [ampsimulator, setAmpsimulator] = useState<boolean>(false);
  const [preampType, setPreampType] = useState<PreampType>('jc-120');
  const [cabinetType, setCabinetType] = useState<CabinetType | 'none'>('none');
  const [speakerSize, setSpeakerSize] = useState<FenderSpeakerInches>(12);

  const dispatch = useDispatch();

  const onChangeStateCallback = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const checked = event.currentTarget.checked;

      if (checked) {
        X('mixer').module('ampsimulator').activate();
        X('oneshot').module('ampsimulator').activate();
        X('audio').module('ampsimulator').activate();
        X('stream').module('ampsimulator').activate();
        X('noise').module('ampsimulator').activate();

        const mastervolume = { mastervolume: 0.2 };

        X('mixer').param(mastervolume);
        X('oneshot').param(mastervolume);
        X('audio').param(mastervolume);
        X('stream').param(mastervolume);
        X('noise').param(mastervolume);

        dispatch(setMasterVolume(0.2));
      } else {
        X('mixer').module('ampsimulator').deactivate();
        X('oneshot').module('ampsimulator').deactivate();
        X('audio').module('ampsimulator').deactivate();
        X('stream').module('ampsimulator').deactivate();
        X('noise').module('ampsimulator').deactivate();

        const mastervolume = { mastervolume: 1 };

        X('mixer').param(mastervolume);
        X('oneshot').param(mastervolume);
        X('audio').param(mastervolume);
        X('stream').param(mastervolume);
        X('noise').param(mastervolume);

        dispatch(setMasterVolume(1));
      }

      setAmpsimulator(checked);
    },
    [dispatch]
  );

  const onChangePreamplifier = useCallback(
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      const type = event.currentTarget.value;

      switch (type) {
        case 'jc-120': {
          const param: AmpSimulatorParams = {
            state: ampsimulator,
            preampType: 'jc-120',
            preamp: {
              state: true,
              volume: 0.2,
              bright: 0,
              bass: 8,
              middle: -12,
              treble: 4,
              level: 1
            }
          };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          setPreampType(type);

          break;
        }

        case 'gsp2101': {
          const param: AmpSimulatorParams = {
            state: ampsimulator,
            preampType: 'gsp2101',
            preamp: {
              state: true,
              air: 4,
              level: 1
            }
          };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          setPreampType(type);

          break;
        }

        case 'twin':
        case 'bassman': {
          const param: AmpSimulatorParams = {
            state: ampsimulator,
            preampType: type,
            preamp: {
              state: true,
              pre: {
                state: true,
                gain: 0.5,
                bass: 0,
                middle: 0,
                treble: 0,
                level: 1,
                samples: 1024,
                oversample: '4x'
              },
              post: {
                state: true,
                inch: -1,
                tilt: true
              }
            }
          };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          setPreampType(type);

          break;
        }

        case 'ac30': {
          const param: AmpSimulatorParams = {
            state: ampsimulator,
            preampType: type,
            preamp: {
              state: true,
              level: 1,
              samples: 1024,
              pre: {
                state: true,
                oversample: '4x',
                gain: 0.5
              },
              post: {
                state: true,
                oversample: '4x',
                bass: 0,
                treble: 0,
                tone: 0
              }
            }
          };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          setPreampType(type);

          break;
        }

        case 'dr103': {
          const param: AmpSimulatorParams = {
            state: ampsimulator,
            preampType: type,
            preamp: {
              state: true,
              level: 1,
              samples: 1024,
              pre: {
                state: true,
                oversample: '4x',
                gain: 0.5
              },
              post: {
                state: true,
                oversample: '4x',
                bass: 0,
                middle: 0,
                treble: 0
              }
            }
          };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          setPreampType(type);

          break;
        }

        case 'jtm45': {
          const param: AmpSimulatorParams = {
            state: ampsimulator,
            preampType: 'jtm45',
            preamp: {
              state: true,
              level: 1,
              samples: 512,
              pre: { state: true, gain: 0.5, lead: 0.5 },
              post: { state: true }
            }
          };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          setPreampType(type);

          break;
        }

        case 'jmp': {
          const param: AmpSimulatorParams = {
            state: ampsimulator,
            preampType: 'jmp',
            preamp: {
              state: true,
              level: 1,
              samples: 1024,
              pre: { state: true, gain: 0.5, lead: 0.5 },
              post: { state: true }
            }
          };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          setPreampType(type);

          break;
        }

        case 'jcm800': {
          const param: AmpSimulatorParams = {
            state: ampsimulator,
            preampType: 'jcm800',
            preamp: {
              state: true,
              level: 1,
              samples: 2048,
              pre: { state: true, gain: 0.5, lead: 0.5 },
              post: { state: true }
            }
          };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          setPreampType(type);

          break;
        }

        case 'mark':
        case 'rectifier': {
          const param: AmpSimulatorParams = {
            state: ampsimulator,
            preampType: type,
            preamp: {
              state: true,
              pre: {
                state: true,
                gain: 0.5,
                level: 1,
                bass: 0,
                middle: 0,
                treble: 0,
                samples: 8192
              },
              post: {
                state: true,
                fc100: 0,
                fc360: 0,
                fc720: 0,
                fc1600: 0,
                fc4800: 0
              }
            }
          };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          setPreampType(type);

          break;
        }

        case 'slo-100': {
          const param: AmpSimulatorParams = {
            state: ampsimulator,
            preampType: type,
            preamp: {
              state: true,
              level: 1,
              samples: 8192,
              pre: { state: true, gain: 0.5, lead: 0.5 },
              post: { state: true }
            }
          };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          setPreampType(type);

          break;
        }

        case '5150': {
          const param: AmpSimulatorParams = {
            state: ampsimulator,
            preampType: type,
            preamp: {
              state: true,
              level: 1,
              samples: 16384,
              pre: { state: true, gain: 0.5, lead: 0.5 },
              post: { state: true }
            }
          };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          setPreampType(type);

          break;
        }

        case 'or120': {
          const param: AmpSimulatorParams = {
            state: ampsimulator,
            preampType: type,
            preamp: {
              state: true,
              level: 1,
              samples: 1024,
              pre: { state: true, gain: 0.5 },
              post: { state: true }
            }
          };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          setPreampType(type);

          break;
        }

        case 'pro120': {
          const param: AmpSimulatorParams = {
            state: ampsimulator,
            preampType: type,
            preamp: {
              state: true,
              level: 1,
              samples: 2048,
              pre: { state: true, gain: 0.5 },
              post: { state: true }
            }
          };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          setPreampType(type);

          break;
        }

        case 'savage120': {
          const param: AmpSimulatorParams = {
            state: ampsimulator,
            preampType: type,
            preamp: {
              state: true,
              level: 1,
              samples: 1024,
              pre: { state: true, gain: 0.5 },
              post: { state: true }
            }
          };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          setPreampType(type);

          break;
        }

        case 'fireball100': {
          const param: AmpSimulatorParams = {
            state: ampsimulator,
            preampType: type,
            preamp: {
              state: true,
              level: 1,
              samples: 2048,
              pre: { state: true, gain: 0.5 },
              post: { state: true }
            }
          };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          setPreampType(type);

          break;
        }

        case 'uberschall': {
          const param: AmpSimulatorParams = {
            state: ampsimulator,
            preampType: type,
            preamp: {
              state: true,
              level: 1,
              samples: 16384,
              pre: { state: true, gain: 0.5, lead: 0.5 },
              post: { state: true }
            }
          };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          setPreampType(type);

          break;
        }
      }
    },
    [ampsimulator]
  );

  const onChangeLevelCallback = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const level = event.currentTarget.valueAsNumber;

      switch (preampType) {
        case 'jc-120':
        case 'gsp2101':
        case 'ac30':
        case 'dr103':
        case 'jtm45':
        case 'jmp':
        case 'jcm800':
        case 'slo-100':
        case '5150':
        case 'or120':
        case 'pro120':
        case 'savage120':
        case 'fireball100':
        case 'uberschall': {
          const param = { preamp: { level } };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          break;
        }

        case 'twin':
        case 'bassman':
        case 'mark':
        case 'rectifier': {
          const param = { preamp: { pre: { level } } };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          break;
        }
      }
    },
    [preampType]
  );

  const onChangeGainCallback = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (preampType === 'gsp2101') {
        return;
      }

      const gain = event.currentTarget.valueAsNumber;

      switch (preampType) {
        case 'jc-120': {
          const param = { preamp: { volume: gain } };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          break;
        }

        default: {
          const param = { preamp: { pre: { gain } } };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          break;
        }
      }
    },
    [preampType]
  );

  const onChangeLeadGainCallback = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const lead = event.currentTarget.valueAsNumber;

    const param = { preamp: { pre: { lead } } };

    X('mixer').module('ampsimulator').param(param);
    X('oneshot').module('ampsimulator').param(param);
    X('audio').module('ampsimulator').param(param);
    X('stream').module('ampsimulator').param(param);
    X('noise').module('ampsimulator').param(param);
  }, []);

  const onChangeBrightCallback = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (preampType !== 'jc-120' && preampType !== 'gsp2101') {
        return;
      }

      if (preampType === 'jc-120') {
        const bright = event.currentTarget.valueAsNumber;

        const param = { preamp: { bright } };

        X('mixer').module('ampsimulator').param(param);
        X('oneshot').module('ampsimulator').param(param);
        X('audio').module('ampsimulator').param(param);
        X('stream').module('ampsimulator').param(param);
        X('noise').module('ampsimulator').param(param);
      } else {
        const air = event.currentTarget.valueAsNumber;

        const param = { preamp: { air } };

        X('mixer').module('ampsimulator').param(param);
        X('oneshot').module('ampsimulator').param(param);
        X('audio').module('ampsimulator').param(param);
        X('stream').module('ampsimulator').param(param);
        X('noise').module('ampsimulator').param(param);
      }
    },
    [preampType]
  );

  const onChangeBassCallback = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (preampType === 'gsp2101') {
        return;
      }

      const bass = event.currentTarget.valueAsNumber;

      switch (preampType) {
        case 'jc-120': {
          const param = { preamp: { bass } };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          break;
        }

        case 'ac30':
        case 'dr103':
        case 'jtm45':
        case 'jmp':
        case 'jcm800':
        case 'slo-100':
        case '5150':
        case 'or120':
        case 'pro120':
        case 'savage120':
        case 'fireball100':
        case 'uberschall': {
          const param = { preamp: { post: { bass } } };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          break;
        }

        case 'twin':
        case 'bassman':
        case 'mark':
        case 'rectifier': {
          const param = { preamp: { pre: { bass } } };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          break;
        }
      }
    },
    [preampType]
  );

  const onChangeMiddleCallback = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (preampType === 'gsp2101' || preampType === 'ac30') {
        return;
      }

      const middle = event.currentTarget.valueAsNumber;

      switch (preampType) {
        case 'jc-120': {
          const param = { preamp: { middle } };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          break;
        }

        case 'dr103':
        case 'jtm45':
        case 'jmp':
        case 'jcm800':
        case 'slo-100':
        case '5150':
        case 'pro120':
        case 'savage120':
        case 'fireball100':
        case 'uberschall': {
          const param = { preamp: { post: { middle } } };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          break;
        }

        case 'twin':
        case 'bassman':
        case 'mark':
        case 'rectifier': {
          const param = { preamp: { pre: { middle } } };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          break;
        }
      }
    },
    [preampType]
  );

  const onChangeTrebleCallback = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (preampType === 'gsp2101') {
        return;
      }

      const treble = event.currentTarget.valueAsNumber;

      switch (preampType) {
        case 'jc-120': {
          const param = { preamp: { treble } };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          break;
        }

        case 'ac30':
        case 'dr103':
        case 'jtm45':
        case 'jmp':
        case 'jcm800':
        case 'slo-100':
        case '5150':
        case 'or120':
        case 'pro120':
        case 'savage120':
        case 'fireball100':
        case 'uberschall': {
          const param = { preamp: { post: { treble } } };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          break;
        }

        case 'twin':
        case 'bassman':
        case 'mark':
        case 'rectifier': {
          const param = { preamp: { pre: { treble } } };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          break;
        }
      }
    },
    [preampType]
  );

  const onChangePresenceCallback = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const presence = event.currentTarget.valueAsNumber;

      switch (preampType) {
        case 'jcm800':
        case 'slo-100':
        case '5150':
        case 'savage120':
        case 'fireball100': {
          const param = { preamp: { post: { presence } } };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          break;
        }

        default: {
          break;
        }
      }
    },
    [preampType]
  );

  const onChangeToneCallback = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (preampType !== 'ac30') {
        return;
      }

      const tone = event.currentTarget.valueAsNumber;

      const param = { preamp: { post: { tone } } };

      X('mixer').module('ampsimulator').param(param);
      X('oneshot').module('ampsimulator').param(param);
      X('audio').module('ampsimulator').param(param);
      X('stream').module('ampsimulator').param(param);
      X('noise').module('ampsimulator').param(param);
    },
    [preampType]
  );

  const onChange100HzCallback = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (preampType !== 'mark' && preampType !== 'rectifier') {
        return;
      }

      const gain = event.currentTarget.valueAsNumber;

      const param = { preamp: { post: { fc100: gain } } };

      X('mixer').module('ampsimulator').param(param);
      X('oneshot').module('ampsimulator').param(param);
      X('audio').module('ampsimulator').param(param);
      X('stream').module('ampsimulator').param(param);
      X('noise').module('ampsimulator').param(param);
    },
    [preampType]
  );

  const onChange360HzCallback = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (preampType !== 'mark' && preampType !== 'rectifier') {
        return;
      }

      const gain = event.currentTarget.valueAsNumber;

      const param = { preamp: { post: { fc360: gain } } };

      X('mixer').module('ampsimulator').param(param);
      X('oneshot').module('ampsimulator').param(param);
      X('audio').module('ampsimulator').param(param);
      X('stream').module('ampsimulator').param(param);
      X('noise').module('ampsimulator').param(param);
    },
    [preampType]
  );

  const onChange720HzCallback = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (preampType !== 'mark' && preampType !== 'rectifier') {
        return;
      }

      const gain = event.currentTarget.valueAsNumber;

      const param = { preamp: { post: { fc720: gain } } };

      X('mixer').module('ampsimulator').param(param);
      X('oneshot').module('ampsimulator').param(param);
      X('audio').module('ampsimulator').param(param);
      X('stream').module('ampsimulator').param(param);
      X('noise').module('ampsimulator').param(param);
    },
    [preampType]
  );

  const onChange1600HzCallback = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (preampType !== 'mark' && preampType !== 'rectifier') {
        return;
      }

      const gain = event.currentTarget.valueAsNumber;

      const param = { preamp: { post: { fc1600: gain } } };

      X('mixer').module('ampsimulator').param(param);
      X('oneshot').module('ampsimulator').param(param);
      X('audio').module('ampsimulator').param(param);
      X('stream').module('ampsimulator').param(param);
      X('noise').module('ampsimulator').param(param);
    },
    [preampType]
  );

  const onChange4800HzCallback = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (preampType !== 'mark' && preampType !== 'rectifier') {
        return;
      }

      const gain = event.currentTarget.valueAsNumber;

      const param = { preamp: { post: { fc4800: gain } } };

      X('mixer').module('ampsimulator').param(param);
      X('oneshot').module('ampsimulator').param(param);
      X('audio').module('ampsimulator').param(param);
      X('stream').module('ampsimulator').param(param);
      X('noise').module('ampsimulator').param(param);
    },
    [preampType]
  );

  const onChangeSpeakerSize = useCallback(
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      if (preampType !== 'twin' && preampType !== 'bassman') {
        return;
      }

      const inch = Number(event.currentTarget.value);

      switch (inch) {
        case -1:
        case 10:
        case 12:
        case 15: {
          const param = { preamp: { post: { inch } } };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          setSpeakerSize(inch);

          break;
        }
      }
    },
    [preampType]
  );

  const onChangeCabinetCallback = useCallback(
    (event: React.ChangeEvent<HTMLSelectElement>) => {
      const type = event.currentTarget.value;

      switch (type) {
        case 'jc-1202x12':
        case 'gsp2101speaker':
        case 'twin2x12':
        case 'bassman4x10':
        case '1960A':
        case '1960B':
        case '1960AV':
        case '1960BV':
        case 'mark1x12':
        case 'rectifier4x12': {
          const param: AmpSimulatorParams = { cabinetType: type, cabinet: { state: true } };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          setCabinetType(type);

          break;
        }

        case 'none': {
          const param = { cabinet: { state: false } };

          X('mixer').module('ampsimulator').param(param);
          X('oneshot').module('ampsimulator').param(param);
          X('audio').module('ampsimulator').param(param);
          X('stream').module('ampsimulator').param(param);
          X('noise').module('ampsimulator').param(param);

          setCabinetType(type);

          break;
        }
      }
    },
    [preampType]
  );

  return (
    <div className='AmpSimulatorFieldset'>
      <Fieldset>
        <Legend>
          <Switch label='Amp' checked={ampsimulator} labelAsText={false} onChange={onChangeStateCallback} />
        </Legend>
        <Select
          label='Select Preamplifier'
          value={preampType}
          values={[
            'jc-120',
            'gsp2101',
            'twin',
            'bassman',
            'ac30',
            'dr103',
            'jtm45',
            'jmp',
            'jcm800',
            'mark',
            'rectifier',
            'slo-100',
            '5150',
            'or120',
            'pro120',
            'savage120',
            'fireball100',
            'uberschall'
          ]}
          texts={[
            'Roland JC-120',
            'DigiTech GSP2101 Clean',
            'Fender Twin Reverb',
            'Fender Bassman',
            'VOX AC30',
            'Hiwatt DR103',
            'Marshall JTM45',
            'Marshall 1959',
            'Marshall JCM800',
            'Mesa/Boogie Mark Series',
            'Mesa/Boogie Rectifier',
            'Soldano SLO-100',
            'Peavey 5150',
            'Orange OR120',
            'Orange Crush Pro 120',
            'ENGL Savage 120',
            'ENGL Fireball 100',
            'Bogner Uberschall'
          ]}
          disabled={false}
          textTransform={false}
          onChange={onChangePreamplifier}
        />
        <ParameterController label='Level' autoupdate={false} defaultValue={1} min={0} max={1} step={0.05} onChange={onChangeLevelCallback} />
        {preampType !== 'gsp2101' ? (
          <ParameterController
            label={preampType === 'jc-120' ? 'Volume' : 'Gain'}
            autoupdate={false}
            defaultValue={0.5}
            min={0}
            max={1}
            step={0.05}
            onChange={onChangeGainCallback}
          />
        ) : null}
        {preampType === 'jtm45' || preampType === 'jmp' || preampType === 'jcm800' || preampType === 'slo-100' || preampType === '5150' ? (
          <ParameterController label='Lead Gain' autoupdate={false} defaultValue={0.5} min={0} max={1} step={0.05} onChange={onChangeLeadGainCallback} />
        ) : null}
        {preampType === 'jc-120' || preampType === 'gsp2101' ? (
          <ParameterController
            label={preampType === 'gsp2101' ? 'Air Booster' : 'Bright'}
            autoupdate={false}
            defaultValue={0}
            min={0}
            max={24}
            step={1}
            onChange={onChangeBrightCallback}
          />
        ) : null}
        {preampType !== 'gsp2101' ? (
          <>
            <ParameterController label='Bass' autoupdate={false} defaultValue={0} min={-18} max={18} step={1} onChange={onChangeBassCallback} />
            {preampType !== 'ac30' && preampType !== 'or120' ? (
              <ParameterController label='Middle' autoupdate={false} defaultValue={0} min={-18} max={18} step={1} onChange={onChangeMiddleCallback} />
            ) : null}
            <ParameterController label='Treble' autoupdate={false} defaultValue={0} min={-18} max={18} step={1} onChange={onChangeTrebleCallback} />
            {preampType === 'jcm800' || preampType === 'slo-100' || preampType === '5150' || preampType === 'savage120' || preampType === 'fireball100' ? (
              <ParameterController label='Presence' autoupdate={false} defaultValue={0} min={-18} max={18} step={1} onChange={onChangePresenceCallback} />
            ) : null}
          </>
        ) : null}
        {preampType === 'mark' || preampType === 'rectifier' ? (
          <>
            <ParameterController label='100 Hz' autoupdate={false} defaultValue={0} min={-18} max={18} step={1} onChange={onChange100HzCallback} />
            <ParameterController label='360 Hz' autoupdate={false} defaultValue={0} min={-18} max={18} step={1} onChange={onChange360HzCallback} />
            <ParameterController label='720 Hz' autoupdate={false} defaultValue={0} min={-18} max={18} step={1} onChange={onChange720HzCallback} />
            <ParameterController label='1600 Hz' autoupdate={false} defaultValue={0} min={-18} max={18} step={1} onChange={onChange1600HzCallback} />
            <ParameterController label='4800 Hz' autoupdate={false} defaultValue={0} min={-18} max={18} step={1} onChange={onChange4800HzCallback} />
          </>
        ) : null}
        {preampType === 'ac30' ? (
          <ParameterController label='Tone' autoupdate={false} defaultValue={0} min={0} max={10} step={1} onChange={onChangeToneCallback} />
        ) : null}
        {preampType === 'twin' || preampType === 'bassman' ? (
          <Select
            label='Select Speaker size'
            value={speakerSize.toString(10)}
            values={['-1', '10', '12', '15']}
            texts={['Not used', '10 inch', '12 inch', '15 inch']}
            disabled={false}
            textTransform={false}
            onChange={onChangeSpeakerSize}
          />
        ) : null}
        <Select
          label='Select Cabinet'
          value={cabinetType}
          values={['none', 'jc-1202x12', 'gsp2101speaker', 'twin2x12', 'bassman4x10', '1960A', '1960B', '1960AV', '1960BV', 'mark1x12', 'rectifier4x12']}
          texts={[
            'None',
            'Roland JC-120 2x12 Open-Back',
            'DigiTech GSP 2101 Speake',
            'Fender Twin Reverb 2x12 Open-Back',
            'Fender Bassman 4x10 Open-Back',
            'Marshall 1960A',
            'Marshall 1960B',
            'Marshall 1960AV',
            'Marshall 1960BV',
            'Mesa/Boogie Mark 1x12 Black Shadow MC-90',
            'Mesa/Boogie Rectifier 4x12 Celestion Vintage 30'
          ]}
          disabled={false}
          textTransform={false}
          onChange={onChangeCabinetCallback}
        />
      </Fieldset>
    </div>
  );
};

import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Transition } from 'react-transition-group';

const animationPropTypes = {
  in: PropTypes.bool,
  delay: PropTypes.number,
  duration: PropTypes.number,
  timingFn: PropTypes.string,
  className: PropTypes.string,
  style: PropTypes.object,
  children: PropTypes.node
};

const animationDefaultProps = {
  in: false,
  delay: 0,
  duration: 500,
  timingFn: 'ease',
  style: {}
};

function timeoutFor(props) {
  return (props.delay || 0) + (props.duration || 0);
}

class Fade extends Component {
  render() {
    const {
      in: inProp,
      enterOpacity,
      exitOpacity,
      delay,
      duration,
      timingFn,
      className,
      style,
      children,
      ...rest
    } = this.props;

    return (
      <Transition in={inProp} appear timeout={timeoutFor(this.props)} {...rest}>
        {(status) => {
          const visible = status === 'entering' || status === 'entered';
          return (
            <div
              className={className}
              style={{
                ...style,
                opacity: visible ? enterOpacity : exitOpacity,
                transition: `opacity ${duration}ms ${timingFn} ${delay}ms`
              }}
            >
              {children}
            </div>
          );
        }}
      </Transition>
    );
  }
}

Fade.propTypes = {
  ...animationPropTypes,
  enterOpacity: PropTypes.number,
  exitOpacity: PropTypes.number
};

Fade.defaultProps = {
  ...animationDefaultProps,
  enterOpacity: 1,
  exitOpacity: 0
};

class Transform extends Component {
  render() {
    const {
      in: inProp,
      enterTransform,
      exitTransform,
      delay,
      duration,
      timingFn,
      className,
      style,
      children,
      ...rest
    } = this.props;

    return (
      <Transition in={inProp} appear timeout={timeoutFor(this.props)} {...rest}>
        {(status) => {
          const visible = status === 'entering' || status === 'entered';
          return (
            <div
              className={className}
              style={{
                ...style,
                transform: visible ? enterTransform : exitTransform,
                transition: `transform ${duration}ms ${timingFn} ${delay}ms`
              }}
            >
              {children}
            </div>
          );
        }}
      </Transition>
    );
  }
}

Transform.propTypes = {
  ...animationPropTypes,
  enterTransform: PropTypes.string,
  exitTransform: PropTypes.string
};

Transform.defaultProps = {
  ...animationDefaultProps,
  enterTransform: 'none',
  exitTransform: 'none'
};

class FadeTransform extends Component {
  render() {
    const { fadeProps, transformProps, children, ...rest } = this.props;
    return (
      <Transform {...rest} {...transformProps}>
        <Fade {...rest} {...fadeProps}>
          {children}
        </Fade>
      </Transform>
    );
  }
}

FadeTransform.propTypes = {
  ...animationPropTypes,
  fadeProps: PropTypes.object,
  transformProps: PropTypes.object
};

FadeTransform.defaultProps = {
  ...animationDefaultProps,
  fadeProps: {},
  transformProps: {}
};

class Stagger extends Component {
  render() {
    const { children, delay, duration, ...rest } = this.props;
    const items = React.Children.toArray(children);
    return (
      <div>
        {items.map((child, index) => {
          if (!React.isValidElement(child)) {
            return child;
          }
          const childDelay = (child.props.delay || 0) + delay + index * duration;
          return React.cloneElement(child, {
            ...rest,
            delay: childDelay
          });
        })}
      </div>
    );
  }
}

Stagger.propTypes = {
  ...animationPropTypes
};

Stagger.defaultProps = {
  ...animationDefaultProps,
  duration: 100
};

export { Fade, Transform, FadeTransform, Stagger };

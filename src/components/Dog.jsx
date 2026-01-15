import { OrbitControls, useGLTF } from '@react-three/drei'
import { useThree } from '@react-three/fiber'


const Dog = () => {

    const scene = useGLTF("/models/dog.drc.glb")

    useThree(({ camera, scene, gl }) => {
        camera.position.z = 0.5
    })
    return (
        <>
            <primitive object={scene.scene} position={[0.25, -0.55, 0]} rotation={[ 0, Math.PI/3.22, 0 ]} />
            <directionalLight intensity={10} color={0xFFFFFF} position={[0, 5, 5]} />
        </>
    )
}

export default Dog
